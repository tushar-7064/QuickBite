import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaKey,
  FaLock,
  FaArrowLeft,
  FaArrowRight,
  FaCheckCircle,
  FaEye,
  FaEyeSlash,
  FaShieldAlt,
  FaRedo,
} from "react-icons/fa";
import "./ForgotPassword.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

const ForgotPassword = () => {
  const navigate = useNavigate();

  // Steps: 1 = Enter Email, 2 = Enter OTP, 3 = New Password, 4 = Success
  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Resend OTP countdown timer
  const [resendCooldown, setResendCooldown] = useState(0);

  useEffect(() => {
    let timer;
    if (resendCooldown > 0) {
      timer = setTimeout(() => {
        setResendCooldown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  // ==========================================
  // STEP 1: SEND OTP TO EMAIL
  // ==========================================
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setError("Please enter your registered email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to send verification OTP.");
      }

      setSuccess(data.message || "A 6-digit OTP code has been sent to your email.");
      setStep(2);
      setResendCooldown(60); // 60 seconds cooldown for resend
    } catch (err) {
      console.error("Forgot password error:", err);
      setError(err.message || "Unable to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // STEP 2: VERIFY OTP
  // ==========================================
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const cleanOtp = otp.trim();
    if (!cleanOtp) {
      setError("Please enter the 6-digit verification code.");
      return;
    }

    if (cleanOtp.length !== 6) {
      setError("Verification code must be exactly 6 digits.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          otp: cleanOtp,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Invalid or expired OTP code.");
      }

      setSuccess("OTP verified! You can now create your new password.");
      setStep(3);
    } catch (err) {
      console.error("Verify OTP error:", err);
      setError(err.message || "Failed to verify OTP.");
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // RESEND OTP
  // ==========================================
  const handleResendOtp = async () => {
    if (resendCooldown > 0 || loading) return;

    setError("");
    setSuccess("");

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to resend OTP.");
      }

      setSuccess("A new OTP code has been sent to your email.");
      setResendCooldown(60);
    } catch (err) {
      setError(err.message || "Could not resend OTP.");
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // STEP 3: RESET PASSWORD
  // ==========================================
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!newPassword || newPassword.length < 6) {
      setError("New password must be at least 6 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match. Please re-enter.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          otp: otp.trim(),
          newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to reset password.");
      }

      setStep(4);
    } catch (err) {
      console.error("Reset password error:", err);
      setError(err.message || "Failed to update password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-password-page">
      <div className="forgot-password-card">
        {/* LOGO */}
        <Link to="/" className="forgot-logo">
          ðŸ” <span>QuickBite</span>
        </Link>

        {/* STEP PROGRESS INDICATOR */}
        {step < 4 && (
          <div className="forgot-steps-bar">
            <div
              className={`step-node ${
                step === 1 ? "active" : step > 1 ? "completed" : ""
              }`}
            >
              <div className="step-circle">
                {step > 1 ? <FaCheckCircle /> : "1"}
              </div>
              <span className="step-label">Email</span>
            </div>

            <div
              className={`step-node ${
                step === 2 ? "active" : step > 2 ? "completed" : ""
              }`}
            >
              <div className="step-circle">
                {step > 2 ? <FaCheckCircle /> : "2"}
              </div>
              <span className="step-label">Verify</span>
            </div>

            <div
              className={`step-node ${
                step === 3 ? "active" : step > 3 ? "completed" : ""
              }`}
            >
              <div className="step-circle">
                {step > 3 ? <FaCheckCircle /> : "3"}
              </div>
              <span className="step-label">Password</span>
            </div>
          </div>
        )}

        {/* ERROR ALERT */}
        {error && (
          <div className="forgot-alert error">
            <span>âš ï¸ {error}</span>
          </div>
        )}

        {/* SUCCESS ALERT */}
        {success && step < 4 && (
          <div className="forgot-alert success">
            <span>âœ… {success}</span>
          </div>
        )}

        {/* =========================================================
            STEP 1: ENTER EMAIL
           ========================================================= */}
        {step === 1 && (
          <div>
            <div className="forgot-header">
              <h2>Forgot Password?</h2>
              <p>
                Enter your registered QuickBite email address and we'll send you
                a 6-digit OTP code to reset your password.
              </p>
            </div>

            <form onSubmit={handleSendOtp}>
              <div className="forgot-form-group">
                <label>Email Address</label>
                <div className="forgot-input-wrap">
                  <FaEnvelope className="forgot-input-icon" />
                  <input
                    type="email"
                    className="forgot-input"
                    placeholder="e.g. yourname@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    autoFocus
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="forgot-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="forgot-spinner"></div>
                    <span>Sending Code...</span>
                  </>
                ) : (
                  <>
                    <span>Send Verification Code</span>
                    <FaArrowRight />
                  </>
                )}
              </button>
            </form>

            <Link to="/login" className="forgot-back-link">
              <FaArrowLeft />
              <span>Back to Login</span>
            </Link>
          </div>
        )}

        {/* =========================================================
            STEP 2: ENTER OTP
           ========================================================= */}
        {step === 2 && (
          <div>
            <div className="forgot-header">
              <h2>Enter Verification Code</h2>
              <p>
                We sent a 6-digit OTP to{" "}
                <span className="email-chip">{email}</span>. Please enter it
                below:
              </p>
            </div>

            <form onSubmit={handleVerifyOtp}>
              <div className="otp-container">
                <input
                  type="text"
                  maxLength={6}
                  className="otp-big-input"
                  placeholder="------"
                  value={otp}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, "");
                    setOtp(val);
                  }}
                  autoFocus
                  required
                />
              </div>

              <div className="otp-helpers">
                <div className="otp-timer">
                  <span>â± Valid for 10 minutes</span>
                </div>

                <button
                  type="button"
                  className="resend-btn"
                  onClick={handleResendOtp}
                  disabled={resendCooldown > 0 || loading}
                >
                  <FaRedo style={{ marginRight: "4px" }} />
                  {resendCooldown > 0
                    ? `Resend in ${resendCooldown}s`
                    : "Resend Code"}
                </button>
              </div>

              <div style={{ textAlign: "center", marginBottom: "16px" }}>
                <button
                  type="button"
                  className="change-email-btn"
                  onClick={() => {
                    setStep(1);
                    setError("");
                    setSuccess("");
                  }}
                >
                  Wrong email address? Change Email
                </button>
              </div>

              <button
                type="submit"
                className="forgot-btn"
                disabled={loading || otp.length < 6}
              >
                {loading ? (
                  <>
                    <div className="forgot-spinner"></div>
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <span>Verify Code</span>
                    <FaArrowRight />
                  </>
                )}
              </button>
            </form>

            <Link to="/login" className="forgot-back-link">
              <FaArrowLeft />
              <span>Back to Login</span>
            </Link>
          </div>
        )}

        {/* =========================================================
            STEP 3: NEW PASSWORD
           ========================================================= */}
        {step === 3 && (
          <div>
            <div className="forgot-header">
              <h2>Set New Password</h2>
              <p>
                Enter a strong password of at least 6 characters for your
                account.
              </p>
            </div>

            <form onSubmit={handleResetPassword}>
              <div className="forgot-form-group">
                <label>New Password</label>
                <div className="forgot-input-wrap">
                  <FaLock className="forgot-input-icon" />
                  <input
                    type={showPassword ? "text" : "password"}
                    className="forgot-input forgot-input-password"
                    placeholder="Enter new password (min. 6 characters)"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    autoComplete="new-password"
                    autoFocus
                    required
                  />
                  <button
                    type="button"
                    className="forgot-toggle-pwd"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <div className="forgot-form-group">
                <label>Confirm New Password</label>
                <div className="forgot-input-wrap">
                  <FaShieldAlt className="forgot-input-icon" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    className="forgot-input forgot-input-password"
                    placeholder="Re-enter new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    autoComplete="new-password"
                    required
                  />
                  <button
                    type="button"
                    className="forgot-toggle-pwd"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="forgot-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="forgot-spinner"></div>
                    <span>Updating Password...</span>
                  </>
                ) : (
                  <>
                    <span>Update Password</span>
                    <FaArrowRight />
                  </>
                )}
              </button>
            </form>

            <Link to="/login" className="forgot-back-link">
              <FaArrowLeft />
              <span>Cancel & Back to Login</span>
            </Link>
          </div>
        )}

        {/* =========================================================
            STEP 4: SUCCESS
           ========================================================= */}
        {step === 4 && (
          <div className="forgot-success-box">
            <div className="forgot-success-icon">
              <FaCheckCircle />
            </div>

            <h2>Password Reset Successful!</h2>
            <p>
              Your QuickBite account password has been updated securely. You can
              now sign in using your new credentials.
            </p>

            <button
              type="button"
              className="forgot-btn"
              onClick={() => navigate("/login")}
            >
              <span>Back to Login</span>
              <FaArrowRight />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;

