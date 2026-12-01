
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");
const { sendResetOtpEmail } = require("../utils/sendEmail");

const router = express.Router();

// =====================================================
// REGISTER
// POST /api/auth/register
// =====================================================

router.post("/register", async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (
      !name ||
      typeof name !== "string" ||
      !email ||
      typeof email !== "string" ||
      !password ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedName = name.trim();

    if (!normalizedName || !normalizedEmail) {
      return res.status(400).json({
        success: false,
        message: "Name and email cannot be empty.",
      });
    }

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // IMPORTANT:
    // Public registration always creates a normal user.
    // Never accept role from req.body.
    const user = new User({
      name: normalizedName,
      email: normalizedEmail,
      phone:
        typeof phone === "string" ? phone.trim() : "",
      password: hashedPassword,
    });

    const savedUser = await user.save();

    console.log("USER REGISTERED:", savedUser.email);

    return res.status(201).json({
      success: true,
      message: "Registration successful.",
      user: {
        id: savedUser._id,
        name: savedUser.name,
        email: savedUser.email,
        phone: savedUser.phone,
        role: savedUser.role,
      },
    });
  } catch (error) {
    console.error("REGISTER ERROR:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Registration failed.",
      error:
        process.env.NODE_ENV === "development"
          ? error.message
          : undefined,
    });
  }
});

// =====================================================
// LOGIN
// POST /api/auth/login
// =====================================================

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      !email ||
      typeof email !== "string" ||
      !password ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is missing.");

      return res.status(500).json({
        success: false,
        message: "Server authentication configuration is missing.",
      });
    }

    // Role comes ONLY from the MongoDB user document.
    // No email-based Admin promotion.
    const role = user.role;

    const token = jwt.sign(
      {
        userId: user._id.toString(),
        email: user.email,
        role: role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    console.log(
      "LOGIN SUCCESS:",
      user.email,
      "ROLE:",
      role
    );

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: role,
      },
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error.message);

    return res.status(500).json({
      success: false,
      message: "Login failed.",
      error:
        process.env.NODE_ENV === "development"
          ? error.message
          : undefined,
    });
  }
});

// =====================================================
// GET CURRENT USER
// GET /api/auth/me
// =====================================================

router.get("/me", authMiddleware, async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      user: {
        id: req.user.userId,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
      },
    });
  } catch (error) {
    console.error("GET CURRENT USER ERROR:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to get current user.",
    });
  }
});

// =====================================================
// UPDATE USER PROFILE
// PUT /api/auth/profile
// =====================================================

router.put("/profile", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    const { name, phone } = req.body;

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid name.",
        });
      }

      user.name = name.trim();
    }

    if (phone !== undefined) {
      if (typeof phone !== "string") {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid phone number.",
        });
      }

      user.phone = phone.trim();
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("UPDATE PROFILE ERROR:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update profile.",
    });
  }
});

// =====================================================
// FORGOT PASSWORD - SEND OTP
// POST /api/auth/forgot-password
// =====================================================

router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email || typeof email !== "string" || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Email address is required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message:
          "No QuickBite account exists with this email address.",
      });
    }

    // Generate cryptographically secure 6-digit OTP.
    const otp = crypto.randomInt(100000, 1000000).toString();

    // OTP valid for 10 minutes.
    user.resetOtp = otp;
    user.resetOtpExpires = new Date(
      Date.now() + 10 * 60 * 1000
    );

    await user.save();

    try {
      await sendResetOtpEmail(
        normalizedEmail,
        otp,
        user.name || "Customer"
      );

      console.log(
        "PASSWORD RESET OTP EMAIL SENT:",
        normalizedEmail
      );
    } catch (mailError) {
      console.error(
        "OTP EMAIL ERROR:",
        mailError.message
      );

      // Clear OTP if email delivery fails.
      user.resetOtp = null;
      user.resetOtpExpires = null;
      await user.save();

      return res.status(500).json({
        success: false,
        message:
          "Failed to send OTP email. Please try again.",
      });
    }

    return res.status(200).json({
      success: true,
      message:
        "A 6-digit OTP has been sent to your email. Please check your inbox and spam folder.",
    });
  } catch (error) {
    console.error("FORGOT PASSWORD ERROR:", error.message);

    return res.status(500).json({
      success: false,
      message: "An error occurred while sending OTP.",
    });
  }
});

// =====================================================
// VERIFY OTP
// POST /api/auth/verify-otp
// =====================================================

router.post("/verify-otp", async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (
      !email ||
      typeof email !== "string" ||
      !otp
    ) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP code are required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const cleanOtp = String(otp).trim();

    const user = await User.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User account not found.",
      });
    }

    if (!user.resetOtp || !user.resetOtpExpires) {
      return res.status(400).json({
        success: false,
        message:
          "No OTP was requested for this account or it has already been used.",
      });
    }

    if (new Date() > new Date(user.resetOtpExpires)) {
      return res.status(400).json({
        success: false,
        message: "OTP has expired. Please request a new one.",
      });
    }

    if (user.resetOtp !== cleanOtp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP code. Please check and try again.",
      });
    }

    return res.status(200).json({
      success: true,
      message:
        "OTP verified successfully. You can now set your new password.",
    });
  } catch (error) {
    console.error("VERIFY OTP ERROR:", error.message);

    return res.status(500).json({
      success: false,
      message: "An error occurred while verifying OTP.",
    });
  }
});

// =====================================================
// RESET PASSWORD
// POST /api/auth/reset-password
// =====================================================

router.post("/reset-password", async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (
      !email ||
      typeof email !== "string" ||
      !otp ||
      !newPassword ||
      typeof newPassword !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Email, OTP and new password are required.",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message:
          "New password must be at least 6 characters long.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const cleanOtp = String(otp).trim();

    const user = await User.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User account not found.",
      });
    }

    if (!user.resetOtp || !user.resetOtpExpires) {
      return res.status(400).json({
        success: false,
        message:
          "No active password reset request found. Please request a new OTP.",
      });
    }

    if (new Date() > new Date(user.resetOtpExpires)) {
      return res.status(400).json({
        success: false,
        message: "OTP has expired. Please request a new one.",
      });
    }

    if (user.resetOtp !== cleanOtp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP code. Please check and try again.",
      });
    }

    const hashedPassword = await bcrypt.hash(
      newPassword,
      10
    );

    user.password = hashedPassword;

    // OTP can only be used once.
    user.resetOtp = null;
    user.resetOtpExpires = null;

    await user.save();

    console.log(
      "PASSWORD RESET SUCCESS:",
      normalizedEmail
    );

    return res.status(200).json({
      success: true,
      message:
        "Your password has been reset successfully! You can now log in.",
    });
  } catch (error) {
    console.error("RESET PASSWORD ERROR:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to reset password. Please try again.",
    });
  }
});

module.exports = router;
