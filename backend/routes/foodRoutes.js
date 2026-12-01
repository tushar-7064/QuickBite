const express = require("express");
const mongoose = require("mongoose");

const FoodItem = require("../models/FoodItem");
const Restaurant = require("../models/Restaurant");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

// =====================================================
// COMMON HELPERS
// =====================================================

const RESTAURANT_FIELDS =
  "name category subcategory cuisine location";

const ALLOWED_FOOD_FIELDS = [
  "restaurant",
  "name",
  "image",
  "description",
  "category",
  "subcategory",
  "price",
  "rating",
  "isVeg",
  "status",
  "isAvailable",
];

const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const parseBoolean = (value) => {
  if (typeof value === "boolean") return value;
  if (value === "true" || value === 1 || value === "1") {
    return true;
  }
  if (value === "false" || value === 0 || value === "0") {
    return false;
  }
  return null;
};

const getAllowedFields = (body) => {
  const data = {};

  for (const field of ALLOWED_FOOD_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      data[field] = body[field];
    }
  }

  return data;
};

// =====================================================
// GET ALL FOOD ITEMS
// GET /api/food
// Public API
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

    const formattedFoodItems = foodItems.map((food) => ({
      ...food,
      restaurant: food.restaurant || null,
      restaurantName: food.restaurant?.name || null,
      restaurantCategory: food.restaurant?.category || null,
      restaurantSubcategory: food.restaurant?.subcategory || null,
      restaurantExists: Boolean(food.restaurant),
      category: food.category || "",
      subcategory: food.subcategory || "",
    }));

    return res.status(200).json(formattedFoodItems);
  } catch (error) {
    console.error("GET food error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch food items",
    });
  }
});

// =====================================================
// GET AVAILABLE FOOD ITEMS
// GET /api/food/available
// Public API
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

    return res.status(200).json(foodItems);
  } catch (error) {
    console.error("GET available food error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch available food items",
    });
  }
});

// =====================================================
// GET FOOD BY RESTAURANT
// GET /api/food/restaurant/:restaurantId
// Public API
// =====================================================

router.get("/restaurant/:restaurantId", async (req, res) => {
  try {
    const { restaurantId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(restaurantId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid restaurant ID",
      });
    }

    const restaurantExists = await Restaurant.exists({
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

    return res.status(200).json(foodItems);
  } catch (error) {
    console.error("GET restaurant food error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch restaurant food",
    });
  }
});

// =====================================================
// GET FOOD BY CATEGORY
// GET /api/food/category/:category
// Public API
// =====================================================

router.get("/category/:category", async (req, res) => {
  try {
    const category = req.params.category.trim();

    const foodItems = await FoodItem.find({
      category: {
        $regex: `^${escapeRegex(category)}$`,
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

    return res.status(200).json(foodItems);
  } catch (error) {
    console.error("GET category food error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch category food",
    });
  }
});

// =====================================================
// GET FOOD BY CATEGORY + SUBCATEGORY
// GET /api/food/category/:category/:subcategory
// Public API
// =====================================================

router.get(
  "/category/:category/:subcategory",
  async (req, res) => {
    try {
      const { category, subcategory } = req.params;

      const foodItems = await FoodItem.find({
        category: {
          $regex: `^${escapeRegex(category.trim())}$`,
          $options: "i",
        },
        subcategory: {
          $regex: `^${escapeRegex(subcategory.trim())}$`,
          $options: "i",
        },
        isAvailable: true,
        status: "Available",
      })
        .populate("restaurant", RESTAURANT_FIELDS)
        .sort({
          createdAt: -1,
        });

      return res.status(200).json(foodItems);
    } catch (error) {
      console.error("GET category/subcategory food error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch category and subcategory food",
      });
    }
  }
);

// =====================================================
// GET SINGLE FOOD ITEM
// GET /api/food/:id
// Public API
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

    const foodItem = await FoodItem.findById(id).populate(
      "restaurant",
      RESTAURANT_FIELDS
    );

    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: "Food item not found",
      });
    }

    return res.status(200).json(foodItem);
  } catch (error) {
    console.error("GET food item error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch food item",
    });
  }
});

// =====================================================
// CREATE FOOD ITEM
// POST /api/food
// ADMIN ONLY
// =====================================================

router.post("/", authMiddleware, adminMiddleware, async (req, res) => {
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
    } = getAllowedFields(req.body);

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

    const restaurantExists = await Restaurant.exists({
      _id: restaurant,
    });

    if (!restaurantExists) {
      return res.status(404).json({
        success: false,
        message: "Selected restaurant does not exist",
      });
    }

    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Food name is required",
      });
    }

    if (typeof category !== "string" || !category.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category is required",
      });
    }

    if (typeof subcategory !== "string" || !subcategory.trim()) {
      return res.status(400).json({
        success: false,
        message: "Subcategory is required",
      });
    }

    const foodPrice = Number(price);

    if (
      price === undefined ||
      price === null ||
      price === "" ||
      !Number.isFinite(foodPrice) ||
      foodPrice < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid price is required",
      });
    }

    const foodRating =
      rating === undefined || rating === null || rating === ""
        ? 0
        : Number(rating);

    if (
      !Number.isFinite(foodRating) ||
      foodRating < 0 ||
      foodRating > 5
    ) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 0 and 5",
      });
    }

    const vegValue =
      isVeg === undefined ? false : parseBoolean(isVeg);

    const availabilityValue =
      isAvailable === undefined ? true : parseBoolean(isAvailable);

    if (vegValue === null || availabilityValue === null) {
      return res.status(400).json({
        success: false,
        message: "Invalid food availability or veg value",
      });
    }

    const foodItem = await FoodItem.create({
      restaurant,
      name: name.trim(),
      image: typeof image === "string" ? image.trim() : "",
      description:
        typeof description === "string" ? description.trim() : "",
      category: category.trim(),
      subcategory: subcategory.trim(),
      price: foodPrice,
      rating: foodRating,
      isVeg: vegValue,
      status: status || "Available",
      isAvailable: availabilityValue,
    });

    const populatedFood = await FoodItem.findById(foodItem._id).populate(
      "restaurant",
      RESTAURANT_FIELDS
    );

    return res.status(201).json({
      success: true,
      message: "Food item created successfully",
      foodItem: populatedFood,
    });
  } catch (error) {
    console.error("CREATE food error:", error);

    return res.status(400).json({
      success: false,
      message: "Failed to create food item",
      error: error.message,
    });
  }
});

// =====================================================
// UPDATE FOOD ITEM
// PUT /api/food/:id
// ADMIN ONLY
// =====================================================

router.put("/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid food ID",
      });
    }

    const updateData = getAllowedFields(req.body);

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update",
      });
    }

    // Clean and validate string fields.
    const stringFields = [
      "name",
      "image",
      "description",
      "category",
      "subcategory",
      "status",
    ];

    for (const field of stringFields) {
      if (updateData[field] !== undefined) {
        if (typeof updateData[field] !== "string") {
          return res.status(400).json({
            success: false,
            message: `Invalid ${field}`,
          });
        }

        updateData[field] = updateData[field].trim();
      }
    }

    if (updateData.name !== undefined && !updateData.name) {
      return res.status(400).json({
        success: false,
        message: "Food name cannot be empty",
      });
    }

    if (updateData.category !== undefined && !updateData.category) {
      return res.status(400).json({
        success: false,
        message: "Category cannot be empty",
      });
    }

    if (updateData.subcategory !== undefined && !updateData.subcategory) {
      return res.status(400).json({
        success: false,
        message: "Subcategory cannot be empty",
      });
    }

    // Validate restaurant if it is being changed.
    if (updateData.restaurant !== undefined) {
      if (!mongoose.Types.ObjectId.isValid(updateData.restaurant)) {
        return res.status(400).json({
          success: false,
          message: "Invalid restaurant ID",
        });
      }

      const restaurantExists = await Restaurant.exists({
        _id: updateData.restaurant,
      });

      if (!restaurantExists) {
        return res.status(404).json({
          success: false,
          message: "Selected restaurant does not exist",
        });
      }
    }

    // Validate price.
    if (updateData.price !== undefined) {
      const updatePrice = Number(updateData.price);

      if (
        updateData.price === "" ||
        !Number.isFinite(updatePrice) ||
        updatePrice < 0
      ) {
        return res.status(400).json({
          success: false,
          message: "Price must be a valid non-negative number",
        });
      }

      updateData.price = updatePrice;
    }

    // Validate rating.
    if (updateData.rating !== undefined) {
      const updateRating = Number(updateData.rating);

      if (
        updateData.rating === "" ||
        !Number.isFinite(updateRating) ||
        updateRating < 0 ||
        updateRating > 5
      ) {
        return res.status(400).json({
          success: false,
          message: "Rating must be between 0 and 5",
        });
      }

      updateData.rating = updateRating;
    }

    // Validate boolean fields.
    for (const field of ["isVeg", "isAvailable"]) {
      if (updateData[field] !== undefined) {
        const parsedValue = parseBoolean(updateData[field]);

        if (parsedValue === null) {
          return res.status(400).json({
            success: false,
            message: `Invalid ${field} value`,
          });
        }

        updateData[field] = parsedValue;
      }
    }

    const foodItem = await FoodItem.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    ).populate("restaurant", RESTAURANT_FIELDS);

    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: "Food item not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Food item updated successfully",
      foodItem,
    });
  } catch (error) {
    console.error("UPDATE food error:", error);

    return res.status(400).json({
      success: false,
      message: "Failed to update food item",
      error: error.message,
    });
  }
});

// =====================================================
// DELETE FOOD ITEM
// DELETE /api/food/:id
// ADMIN ONLY
// =====================================================

router.delete("/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid food ID",
      });
    }

    const foodItem = await FoodItem.findByIdAndDelete(id);

    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: "Food item not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Food item deleted successfully",
    });
  } catch (error) {
    console.error("DELETE food error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete food item",
    });
  }
});

// =====================================================
// EXPORT
// =====================================================

module.exports = router;