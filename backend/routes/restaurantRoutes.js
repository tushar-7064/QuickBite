const express = require("express");
const mongoose = require("mongoose");

const Restaurant = require("../models/Restaurant");
const FoodItem = require("../models/FoodItem");

const router = express.Router();

// ==========================================
// GET ALL RESTAURANTS
// GET /api/restaurants
// ==========================================

router.get("/", async (req, res) => {
  try {
    const restaurants = await Restaurant.find().sort({
      createdAt: -1,
    });

    res.status(200).json(restaurants);
  } catch (error) {
    console.error("GET restaurants error:", error);

    res.status(500).json({
      message: "Failed to fetch restaurants",
      error: error.message,
    });
  }
});

// ==========================================
// GET RESTAURANT BY ID
// GET /api/restaurants/:id
// ==========================================

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Check valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid restaurant ID",
      });
    }

    const restaurant = await Restaurant.findById(id);

    if (!restaurant) {
      return res.status(404).json({
        message: "Restaurant not found",
      });
    }

    res.status(200).json(restaurant);
  } catch (error) {
    console.error("GET restaurant by ID error:", error);

    res.status(500).json({
      message: "Failed to fetch restaurant",
      error: error.message,
    });
  }
});

// ==========================================
// CREATE RESTAURANT
// POST /api/restaurants
// ==========================================

router.post("/", async (req, res) => {
  try {
    const restaurant = await Restaurant.create(req.body);

    res.status(201).json({
      message: "Restaurant created successfully",
      restaurant,
    });
  } catch (error) {
    console.error("CREATE restaurant error:", error);

    res.status(400).json({
      message: "Failed to create restaurant",
      error: error.message,
    });
  }
});

// ==========================================
// UPDATE RESTAURANT
// PUT /api/restaurants/:id
// ==========================================

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid restaurant ID",
      });
    }

    const restaurant = await Restaurant.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!restaurant) {
      return res.status(404).json({
        message: "Restaurant not found",
      });
    }

    res.status(200).json({
      message: "Restaurant updated successfully",
      restaurant,
    });
  } catch (error) {
    console.error("UPDATE restaurant error:", error);

    res.status(400).json({
      message: "Failed to update restaurant",
      error: error.message,
    });
  }
});

// ==========================================
// DELETE RESTAURANT + ITS FOOD ITEMS
// DELETE /api/restaurants/:id
// ==========================================

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid restaurant ID",
      });
    }

    // ------------------------------------------
    // 1. Find restaurant
    // ------------------------------------------

    const restaurant = await Restaurant.findById(id);

    if (!restaurant) {
      return res.status(404).json({
        message: "Restaurant not found",
      });
    }

    // ------------------------------------------
    // 2. Delete all food items
    // belonging to this restaurant
    // ------------------------------------------

    const deletedFoodItems = await FoodItem.deleteMany({
      restaurant: id,
    });

    // ------------------------------------------
    // 3. Delete restaurant
    // ------------------------------------------

    await Restaurant.findByIdAndDelete(id);

    // ------------------------------------------
    // 4. Response
    // ------------------------------------------

    res.status(200).json({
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

    res.status(500).json({
      success: false,
      message: "Failed to delete restaurant",
      error: error.message,
    });
  }
});

module.exports = router;