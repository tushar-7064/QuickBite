
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const crypto = require("crypto");
const Razorpay = require("razorpay");

require("dotenv").config();

// =====================================================
// ROUTES
// =====================================================

const restaurantRoutes = require("./routes/restaurantRoutes");
const foodRoutes = require("./routes/foodRoutes");
const orderRoutes = require("./routes/orderRoutes");
const authRoutes = require("./routes/authRoutes");

// =====================================================
// APP
// =====================================================

const app = express();

const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI;

// =====================================================
// CHECK ENV
// =====================================================

if (!MONGO_URI) {
  console.error("MONGO_URI is missing in environment variables");
  process.exit(1);
}

if (!process.env.RAZORPAY_KEY_ID) {
  console.error("RAZORPAY_KEY_ID is missing");
  process.exit(1);
}

if (!process.env.RAZORPAY_KEY_SECRET) {
  console.error("RAZORPAY_KEY_SECRET is missing");
  process.exit(1);
}

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is missing");
  process.exit(1);
}

// =====================================================
// RAZORPAY
// =====================================================

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// =====================================================
// CORS - LOCALHOST + NETLIFY
// =====================================================

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:5175",
  "http://localhost:5176",

  ...(process.env.FRONTEND_URL || "")
    .split(",")
    .map((url) => url.trim().replace(/\/$/, ""))
    .filter(Boolean),
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) {
        return callback(null, true);
      }

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.error("CORS blocked origin:", origin);

      return callback(
        new Error(`CORS blocked for origin: ${origin}`)
      );
    },
    credentials: true,
  })
);

// =====================================================
// BODY PARSER
// =====================================================

app.use(
  express.json({
    limit: "2mb",
  })
);

// =====================================================
// REQUEST LOG
// =====================================================

app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

// =====================================================
// ROUTES
// =====================================================

app.use("/api/restaurants", restaurantRoutes);
app.use("/api/food", foodRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

// =====================================================
// CREATE RAZORPAY ORDER
// POST /api/payment/create-order
// =====================================================

app.post("/api/payment/create-order", async (req, res) => {
  try {
    const { amount, paymentMethod } = req.body;

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment amount.",
      });
    }

    const allowedPaymentMethods = [
      "online",
      "upi",
      "qr",
      "credit-card",
      "debit-card",
      "netbanking",
      "wallet",
      "add-card",
      "gift-card",
    ];

    if (
      paymentMethod &&
      !allowedPaymentMethods.includes(paymentMethod)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment method.",
      });
    }

    const options = {
      amount: Math.round(numericAmount * 100),
      currency: "INR",
      receipt: `quickbite_${Date.now()}`,
      notes: {
        application: "QuickBite",
        paymentMethod: paymentMethod || "online",
      },
    };

    const order = await razorpay.orders.create(options);

    return res.status(200).json({
      success: true,
      order: {
        id: order.id,
        entity: order.entity,
        amount: order.amount,
        amount_paid: order.amount_paid,
        amount_due: order.amount_due,
        currency: order.currency,
        receipt: order.receipt,
        status: order.status,
        notes: order.notes,
      },
      paymentMethod: paymentMethod || "online",
    });
  } catch (error) {
    console.error("Razorpay order creation failed:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create payment order.",
      error:
        process.env.NODE_ENV === "development"
          ? error.message
          : undefined,
    });
  }
});

// =====================================================
// VERIFY RAZORPAY PAYMENT
// POST /api/payment/verify
// =====================================================

app.post("/api/payment/verify", async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment details are missing.",
      });
    }

    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generatedSignature !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Payment verification failed.",
      });
    }

    let detectedPaymentMethod = "Online Payment";

    try {
      const paymentDetails = await razorpay.payments.fetch(
        razorpay_payment_id
      );

      const bankNames = {
        BARB_R: "Bank of Baroda",
        BARB: "Bank of Baroda",
        SBIN: "State Bank of India",
        HDFC: "HDFC Bank",
        ICIC: "ICICI Bank",
        UTIB: "Axis Bank",
        PUNB_R: "Punjab National Bank",
        KKBK: "Kotak Mahindra Bank",
        CNRB: "Canara Bank",
        UBIN: "Union Bank of India",
        IDIB: "Indian Bank",
        IOBA: "Indian Overseas Bank",
        MAHB: "Bank of Maharashtra",
        BKID: "Bank of India",
        CBIN: "Central Bank of India",
        UTBI: "United Bank of India",
        IBKL: "IDBI Bank",
        YESB: "Yes Bank",
        INDB: "IndusInd Bank",
        FDRL: "Federal Bank",
      };

      if (paymentDetails) {
        if (paymentDetails.method === "netbanking") {
          const bank = paymentDetails.bank || "";
          detectedPaymentMethod =
            `Net Banking - ${bankNames[bank] || bank || "Bank"}`;
        } else if (paymentDetails.method === "upi") {
          detectedPaymentMethod = "UPI";
        } else if (paymentDetails.method === "card") {
          detectedPaymentMethod = paymentDetails.card?.type
            ? `${paymentDetails.card.type.toUpperCase()} Card`
            : "Card Payment";
        } else if (paymentDetails.method === "wallet") {
          detectedPaymentMethod = paymentDetails.wallet
            ? `Wallet - ${paymentDetails.wallet}`
            : "Wallet";
        }
      }
    } catch (fetchErr) {
      console.warn(
        "Could not fetch payment method:",
        fetchErr.message
      );
    }

    console.log("PAYMENT VERIFIED");
    console.log("Payment ID:", razorpay_payment_id);
    console.log("Razorpay Order ID:", razorpay_order_id);
    console.log("Payment Method:", detectedPaymentMethod);

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully.",
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
      paymentMethod: detectedPaymentMethod,
    });
  } catch (error) {
    console.error("Payment verification error:", error);

    return res.status(500).json({
      success: false,
      message: "Payment verification failed.",
    });
  }
});

// =====================================================
// HEALTH CHECK
// =====================================================

app.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "QuickBite API is running.",
    port: PORT,
  });
});

// =====================================================
// MONGODB CONNECTION
// =====================================================

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected successfully");
    console.log("Database:", mongoose.connection.name);
    console.log("Host:", mongoose.connection.host);

    try {
      const restaurantCount = await mongoose.connection.db
        .collection("restaurants")
        .countDocuments();

      const foodCount = await mongoose.connection.db
        .collection("fooditems")
        .countDocuments();

      const orderCount = await mongoose.connection.db
        .collection("orders")
        .countDocuments();

      console.log("Restaurants:", restaurantCount);
      console.log("Food Items:", foodCount);
      console.log("Orders:", orderCount);
    } catch (error) {
      console.log("Could not count collections:", error.message);
    }

    app.listen(PORT, () => {
      console.log(`QuickBite server running on port ${PORT}`);
      console.log(`Order API: /api/orders`);
      console.log(`Payment API: /api/payment`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed");
    console.error(error.message);
    process.exit(1);
  });
