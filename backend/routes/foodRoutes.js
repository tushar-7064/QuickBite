const express = require("express");
const mongoose = require("mongoose");

const FoodItem = require("../models/FoodItem");
const Restaurant = require("../models/Restaurant");

const router = express.Router();

// =====================================================
// POPULATE FIELDS
// =====================================================

const RESTAURANT_FIELDS =
  "name category subcategory cuisine location";

// =====================================================
// GET ALL FOOD ITEMS
// GET /api/food
//
// AdminFoodItems.jsx ke liye
// =====================================================

router.get("/", async (req, res) => {
  try {
    const foodItems = await FoodItem.find()
      .populate("restaurant", RESTAURANT_FIELDS)
      .sort({
        category: 1,
        subcategory: 1,
        createdAt: -1,
      })
      .lean();

    // -------------------------------------------------
    // Mark orphan restaurant references
    // -------------------------------------------------

    const formattedFoodItems = foodItems.map((food) => ({
      ...food,

      restaurant: food.restaurant || null,

      restaurantName:
        food.restaurant?.name || null,

      restaurantCategory:
        food.restaurant?.category || null,

      restaurantSubcategory:
        food.restaurant?.subcategory || null,

      restaurantExists:
        Boolean(food.restaurant),

      category: food.category || "",

      subcategory:
        food.subcategory || "",
    }));

    res.status(200).json(formattedFoodItems);
  } catch (error) {
    console.error("GET food error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch food items",
      error: error.message,
    });
  }
});

// =====================================================
// GET ALL AVAILABLE FOOD ITEMS FOR CUSTOMER
// GET /api/food/available
// =====================================================

router.get("/available", async (req, res) => {
  try {
    const foodItems = await FoodItem.find({
      isAvailable: true,
      status: "Available",
    })
      .populate("restaurant", RESTAURANT_FIELDS)
      .sort({
        category: 1,
        subcategory: 1,
        createdAt: -1,
      });

    res.status(200).json(foodItems);
  } catch (error) {
    console.error("GET available food error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch available food items",
      error: error.message,
    });
  }
});

// =====================================================
// GET FOOD BY RESTAURANT
// GET /api/food/restaurant/:restaurantId
// =====================================================

router.get(
  "/restaurant/:restaurantId",
  async (req, res) => {
    try {
      const { restaurantId } = req.params;

      if (!mongoose.Types.ObjectId.isValid(restaurantId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid restaurant ID",
        });
      }

      const restaurantExists =
        await Restaurant.exists({
          _id: restaurantId,
        });

      if (!restaurantExists) {
        return res.status(404).json({
          success: false,
          message: "Restaurant not found",
        });
      }

      const foodItems = await FoodItem.find({
        restaurant: restaurantId,
        isAvailable: true,
        status: "Available",
      })
        .populate("restaurant", RESTAURANT_FIELDS)
        .sort({
          category: 1,
          subcategory: 1,
          createdAt: -1,
        });

      res.status(200).json(foodItems);
    } catch (error) {
      console.error(
        "GET restaurant food error:",
        error
      );

      res.status(500).json({
        success: false,
        message: "Failed to fetch restaurant food",
        error: error.message,
      });
    }
  }
);

// =====================================================
// GET FOOD BY CATEGORY
// GET /api/food/category/:category
// =====================================================

router.get(
  "/category/:category",
  async (req, res) => {
    try {
      const category = req.params.category.trim();

      const foodItems = await FoodItem.find({
        category: {
          $regex: `^${category}$`,
          $options: "i",
        },

        isAvailable: true,
        status: "Available",
      })
        .populate("restaurant", RESTAURANT_FIELDS)
        .sort({
          subcategory: 1,
          createdAt: -1,
        });

      res.status(200).json(foodItems);
    } catch (error) {
      console.error(
        "GET category food error:",
        error
      );

      res.status(500).json({
        success: false,
        message: "Failed to fetch category food",
        error: error.message,
      });
    }
  }
);

// =====================================================
// GET FOOD BY CATEGORY + SUBCATEGORY
// GET /api/food/category/:category/:subcategory
// =====================================================

router.get(
  "/category/:category/:subcategory",
  async (req, res) => {
    try {
      const {
        category,
        subcategory,
      } = req.params;

      const foodItems = await FoodItem.find({
        category: {
          $regex: `^${category.trim()}$`,
          $options: "i",
        },

        subcategory: {
          $regex: `^${subcategory.trim()}$`,
          $options: "i",
        },

        isAvailable: true,
        status: "Available",
      })
        .populate("restaurant", RESTAURANT_FIELDS)
        .sort({
          createdAt: -1,
        });

      res.status(200).json(foodItems);
    } catch (error) {
      console.error(
        "GET category/subcategory food error:",
        error
      );

      res.status(500).json({
        success: false,
        message:
          "Failed to fetch category and subcategory food",
        error: error.message,
      });
    }
  }
);

// =====================================================
// GET SINGLE FOOD ITEM
// GET /api/food/:id
// =====================================================

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid food ID",
      });
    }

    const foodItem =
      await FoodItem.findById(id)
        .populate(
          "restaurant",
          RESTAURANT_FIELDS
        );

    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: "Food item not found",
      });
    }

    res.status(200).json(foodItem);
  } catch (error) {
    console.error(
      "GET food item error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch food item",
      error: error.message,
    });
  }
});

// =====================================================
// CREATE FOOD ITEM
// POST /api/food
// =====================================================

router.post("/", async (req, res) => {
  try {
    const {
      restaurant,
      name,
      image,
      description,
      category,
      subcategory,
      price,
      rating,
      isVeg,
      status,
      isAvailable,
    } = req.body;

    // -------------------------------------------------
    // RESTAURANT VALIDATION
    // -------------------------------------------------

    if (!restaurant) {
      return res.status(400).json({
        success: false,
        message: "Restaurant is required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(restaurant)) {
      return res.status(400).json({
        success: false,
        message: "Invalid restaurant ID",
      });
    }

    const restaurantExists =
      await Restaurant.exists({
        _id: restaurant,
      });

    if (!restaurantExists) {
      return res.status(404).json({
        success: false,
        message:
          "Selected restaurant does not exist",
      });
    }

    // -------------------------------------------------
    // NAME
    // -------------------------------------------------

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Food name is required",
      });
    }

    // -------------------------------------------------
    // CATEGORY
    // -------------------------------------------------

    if (!category || !category.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category is required",
      });
    }

    // -------------------------------------------------
    // SUBCATEGORY
    // -------------------------------------------------

    if (!subcategory || !subcategory.trim()) {
      return res.status(400).json({
        success: false,
        message: "Subcategory is required",
      });
    }

    // -------------------------------------------------
    // PRICE
    // -------------------------------------------------

    if (
      price === undefined ||
      price === null ||
      Number(price) < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid price is required",
      });
    }

    // -------------------------------------------------
    // RATING VALIDATION
    // -------------------------------------------------

    const foodRating =
      rating === undefined ||
      rating === null ||
      rating === ""
        ? 0
        : Number(rating);

    if (
      Number.isNaN(foodRating) ||
      foodRating < 0 ||
      foodRating > 5
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Rating must be between 0 and 5",
      });
    }

    // -------------------------------------------------
    // CREATE
    // -------------------------------------------------

    const foodItem =
      await FoodItem.create({
        restaurant,

        name: name.trim(),

        image: image
          ? image.trim()
          : "",

        description: description
          ? description.trim()
          : "",

        category: category.trim(),

        subcategory:
          subcategory.trim(),

        price: Number(price),

        rating: foodRating,

        isVeg:
          isVeg !== undefined
            ? Boolean(isVeg)
            : false,

        status:
          status || "Available",

        isAvailable:
          isAvailable !== undefined
            ? Boolean(isAvailable)
            : true,
      });

    // -------------------------------------------------
    // POPULATE RESPONSE
    // -------------------------------------------------

    const populatedFood =
      await FoodItem.findById(
        foodItem._id
      ).populate(
        "restaurant",
        RESTAURANT_FIELDS
      );

    res.status(201).json({
      success: true,
      message:
        "Food item created successfully",
      foodItem: populatedFood,
    });
  } catch (error) {
    console.error(
      "CREATE food error:",
      error
    );

    res.status(400).json({
      success: false,
      message:
        "Failed to create food item",
      error: error.message,
    });
  }
});

// =====================================================
// UPDATE FOOD ITEM
// PUT /api/food/:id
// =====================================================

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid food ID",
      });
    }

    const updateData = {
      ...req.body,
    };

    // -------------------------------------------------
    // CLEAN STRINGS
    // -------------------------------------------------

    if (typeof updateData.name === "string") {
      updateData.name =
        updateData.name.trim();
    }

    if (
      typeof updateData.category === "string"
    ) {
      updateData.category =
        updateData.category.trim();
    }

    if (
      typeof updateData.subcategory ===
      "string"
    ) {
      updateData.subcategory =
        updateData.subcategory.trim();
    }

    if (
      typeof updateData.description ===
      "string"
    ) {
      updateData.description =
        updateData.description.trim();
    }

    if (
      typeof updateData.image === "string"
    ) {
      updateData.image =
        updateData.image.trim();
    }

    // -------------------------------------------------
    // RESTAURANT VALIDATION
    // -------------------------------------------------

    if (updateData.restaurant) {
      if (
        !mongoose.Types.ObjectId.isValid(
          updateData.restaurant
        )
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid restaurant ID",
        });
      }

      const restaurantExists =
        await Restaurant.exists({
          _id: updateData.restaurant,
        });

      if (!restaurantExists) {
        return res.status(404).json({
          success: false,
          message:
            "Selected restaurant does not exist",
        });
      }
    }

    // -------------------------------------------------
    // CATEGORY VALIDATION
    // -------------------------------------------------

    if (
      updateData.category !== undefined &&
      !updateData.category
    ) {
      return res.status(400).json({
        success: false,
        message: "Category cannot be empty",
      });
    }

    // -------------------------------------------------
    // SUBCATEGORY VALIDATION
    // -------------------------------------------------

    if (
      updateData.subcategory !== undefined &&
      !updateData.subcategory
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Subcategory cannot be empty",
      });
    }

    // -------------------------------------------------
    // RATING VALIDATION
    // -------------------------------------------------

    if (updateData.rating !== undefined) {
      const updateRating =
        Number(updateData.rating);

      if (
        Number.isNaN(updateRating) ||
        updateRating < 0 ||
        updateRating > 5
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Rating must be between 0 and 5",
        });
      }

      updateData.rating = updateRating;
    }

    // -------------------------------------------------
    // PRICE
    // -------------------------------------------------

    if (updateData.price !== undefined) {
      const updatePrice =
        Number(updateData.price);

      if (
        Number.isNaN(updatePrice) ||
        updatePrice < 0
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Price must be a valid number",
        });
      }

      updateData.price = updatePrice;
    }

    // -------------------------------------------------
    // UPDATE
    // -------------------------------------------------

    const foodItem =
      await FoodItem.findByIdAndUpdate(
        id,
        updateData,
        {
          new: true,
          runValidators: true,
        }
      ).populate(
        "restaurant",
        RESTAURANT_FIELDS
      );

    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: "Food item not found",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "Food item updated successfully",
      foodItem,
    });
  } catch (error) {
    console.error(
      "UPDATE food error:",
      error
    );

    res.status(400).json({
      success: false,
      message:
        "Failed to update food item",
      error: error.message,
    });
  }
});

// =====================================================
// DELETE FOOD ITEM
// DELETE /api/food/:id
// =====================================================

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid food ID",
      });
    }

    const foodItem =
      await FoodItem.findByIdAndDelete(id);

    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: "Food item not found",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "Food item deleted successfully",
    });
  } catch (error) {
    console.error(
      "DELETE food error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to delete food item",
      error: error.message,
    });
  }
});

// =====================================================
// EXPORT
// =====================================================

module.exports = router;