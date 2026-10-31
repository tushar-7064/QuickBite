
const mongoose = require("mongoose");

// =====================================================
// ORDER ITEM SCHEMA
// =====================================================
const orderItemSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    image: {
      type: String,
      default: "",
    },
    restaurant: {
      type: String,
      default: "QuickBite",
      trim: true,
    },
  },
  {
    _id: false,
  }
);

// =====================================================
// ADDRESS SCHEMA
// =====================================================
const addressSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: "",
      trim: true,
    },
    contact: {
      type: String,
      default: "",
      trim: true,
    },
    building: {
      type: String,
      default: "",
      trim: true,
    },
    address: {
      type: String,
      default: "",
      trim: true,
    },
    location: {
      type: String,
      default: "",
      trim: true,
    },
    addressType: {
      type: String,
      default: "Home",
      trim: true,
    },
    city: {
      type: String,
      default: "Pune",
      trim: true,
    },
    state: {
      type: String,
      default: "Maharashtra",
      trim: true,
    },
    pincode: {
      type: String,
      default: "",
      trim: true,
    },
    someoneElse: {
      type: Boolean,
      default: false,
    },
  },
  {
    _id: false,
  }
);

// =====================================================
// ORDER SCHEMA
// =====================================================
const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
    },

    userId: {
      type: String,
      default: "",
      index: true,
    },

    // CUSTOMER
    customer: {
      name: {
        type: String,
        default: "",
        trim: true,
      },
      email: {
        type: String,
        default: "",
        trim: true,
      },
      phone: {
        type: String,
        default: "",
        trim: true,
      },
    },

    // ITEMS
    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: (items) =>
          Array.isArray(items) && items.length > 0,
        message: "Order must contain at least one item.",
      },
    },

    // PRICE
    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },
    deliveryFee: {
      type: Number,
      default: 0,
      min: 0,
    },
    taxes: {
      type: Number,
      default: 0,
      min: 0,
    },
    total: {
      type: Number,
      required: true,
      min: 0,
    },

    // PAYMENT
    paymentMethod: {
      type: String,
      default: "Online Payment",
      trim: true,
    },
    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed", "Refunded"],
      default: "Pending",
    },
    paymentId: {
      type: String,
      default: "",
      index: true,
    },
    razorpayOrderId: {
      type: String,
      default: "",
      index: true,
    },

    // ADDRESS
    address: {
      type: addressSchema,
      default: () => ({}),
    },

    // ORDER STATUS
    status: {
      type: String,
      enum: [
        "New",
        "Confirmed",
        "Preparing",
        "Ready",
        "Out for Delivery",
        "Delivered",
        "Cancelled",
      ],
      default: "New",
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// =====================================================
// NO PRE-SAVE MIDDLEWARE
// Generate orderNumber in orderRoutes.js before creating
// the order. Do not call next() in a save hook here.
// =====================================================

module.exports = mongoose.model("Order", orderSchema);

