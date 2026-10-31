const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema(
  {
    // ==========================================
    // RESTAURANT NAME
    // ==========================================

    name: {
      type: String,
      required: true,
      trim: true,
    },

    // ==========================================
    // RESTAURANT IMAGE
    // ==========================================

    image: {
      type: String,
      required: true,
      trim: true,
    },

    // ==========================================
    // CATEGORY
    // Example: Italian, Indian, Chinese
    // ==========================================

    category: {
      type: String,
      required: true,
      trim: true,
    },

    // ==========================================
    // SUBCATEGORY
    // Example: Pizza, Pasta, Biryani
    // ==========================================

    subcategory: {
      type: String,
      required: true,
      trim: true,
    },

    // ==========================================
    // CUISINE
    // Example: Italian, Indian, Mughlai
    // ==========================================

    cuisine: {
      type: String,
      required: true,
      trim: true,
    },

    // ==========================================
    // RATING
    // ==========================================

    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    // ==========================================
    // DELIVERY TIME
    // Example: 20-25 min
    // ==========================================

    time: {
      type: String,
      required: true,
      trim: true,
    },

    // ==========================================
    // DELIVERY
    // ==========================================

    delivery: {
      type: String,
      default: "Free Delivery",
      trim: true,
    },

    // ==========================================
    // LOCATION
    // ==========================================

    location: {
      type: String,
      required: true,
      trim: true,
    },

    // ==========================================
    // AVERAGE PRICE
    // ==========================================

    price: {
      type: Number,
      default: 0,
      min: 0,
    },

    // ==========================================
    // STATUS
    // ==========================================

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
  },

  // ==========================================
  // TIMESTAMPS
  // createdAt + updatedAt
  // ==========================================

  {
    timestamps: true,
  }
);

// ==========================================
// EXPORT MODEL
// ==========================================

module.exports = mongoose.model(
  "Restaurant",
  restaurantSchema
);