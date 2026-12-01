
const express = require("express");
const mongoose = require("mongoose");

const Restaurant = require("../models/Restaurant");
const FoodItem = require("../models/FoodItem");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

// Allowed restaurant fields
const allowedFields = [
  "name",
  "image",
  "category",
  "subcategory",
  "cuisine",
  "rating",
  "time",
  "delivery",
  "location",
  "price",
  "status",
];

// ==========================================
// GET ALL RESTAURANTS
// GET /api/restaurants
// PUBLIC ROUTE
// ==========================================

router.get("/", async (req, res) => {
  try {
    const restaurants = await Restaurant.find().sort({
      createdAt: -1,
    });

    return res.status(200).json(restaurants);
  } catch (error) {
    console.error("GET restaurants error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch restaurants",
    });
  }
});

// ==========================================
// GET RESTAURANT BY ID
// GET /api/restaurants/:id
// PUBLIC ROUTE
// ==========================================

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid restaurant ID",
      });
    }

    const restaurant = await Restaurant.findById(id);

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found",
      });
    }

    return res.status(200).json(restaurant);
  } catch (error) {
    console.error("GET restaurant by ID error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch restaurant",
    });
  }
});

// ==========================================
// CREATE RESTAURANT
// POST /api/restaurants
// ADMIN ONLY
// ==========================================

router.post("/", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const restaurantData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        restaurantData[field] = req.body[field];
      }
    });

    const restaurant = await Restaurant.create(restaurantData);

    return res.status(201).json({
      success: true,
      message: "Restaurant created successfully",
      restaurant,
    });
  } catch (error) {
    console.error("CREATE restaurant error:", error);

    return res.status(400).json({
      success: false,
      message: "Failed to create restaurant",
      error: error.message,
    });
  }
});

// ==========================================
// UPDATE RESTAURANT
// PUT /api/restaurants/:id
// ADMIN ONLY
// ==========================================

router.put("/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid restaurant ID",
      });
    }

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update",
      });
    }

    const restaurant = await Restaurant.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Restaurant updated successfully",
      restaurant,
    });
  } catch (error) {
    console.error("UPDATE restaurant error:", error);

    return res.status(400).json({
      success: false,
      message: "Failed to update restaurant",
      error: error.message,
    });
  }
});

// ==========================================
// DELETE RESTAURANT + ITS FOOD ITEMS
// DELETE /api/restaurants/:id
// ADMIN ONLY
// ==========================================

router.delete("/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid restaurant ID",
      });
    }

    // 1. Find restaurant
    const restaurant = await Restaurant.findById(id);

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found",
      });
    }

    // 2. Delete its food items
    const deletedFoodItems = await FoodItem.deleteMany({
      restaurant: id,
    });

    // 3. Delete restaurant
    await Restaurant.findByIdAndDelete(id);

    // 4. Response
    return res.status(200).json({
      success: true,
      message: "Restaurant and its food items deleted successfully",
      restaurant: {
        id: restaurant._id,
        name: restaurant.name,
      },
      deletedFoodItems: deletedFoodItems.deletedCount,
    });
  } catch (error) {
    console.error("DELETE restaurant error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete restaurant",
    });
  }
});

module.exports = router;
