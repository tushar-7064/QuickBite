const mongoose = require("mongoose");
require("dotenv").config();

const Restaurant = require("./models/Restaurant");
const FoodItem = require("./models/FoodItem");

const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

if (!MONGO_URI) {
  console.error("❌ MONGO_URI is missing in .env");
  process.exit(1);
}

const resolveRestaurantImage = (name, cuisine, category) => {
  const query = `${name || ""} ${cuisine || ""} ${category || ""}`.toLowerCase();
  if (query.includes("pizza")) return "/pizza.png";
  if (query.includes("burger")) return "/burger.png";
  if (query.includes("biryani")) return "/Biryani.png";
  if (query.includes("south indian") || query.includes("dosa")) return "/south.png";
  if (query.includes("dragon") || query.includes("chinese")) return "/chinese.png";
  if (query.includes("spice garden")) return "/Spice Garden.png";
  if (query.includes("royal") || query.includes("mughlai")) return "/royal.png";
  if (query.includes("urban tadka") || query.includes("punjabi")) return "/royal.png";
  if (query.includes("italian") || query.includes("pasta")) return "/pasta.jpg";
  if (query.includes("green leaf") || query.includes("healthy")) return "/salad.jpg";
  if (query.includes("cafe mocha") || query.includes("cafe") || query.includes("coffee")) return "/coffee.jpg";
  if (query.includes("tandoori")) return "/Tanduri.png";
  return "/food.png";
};

const resolveFoodImage = (name, category, subcategory) => {
  const query = `${name || ""} ${category || ""} ${subcategory || ""}`.toLowerCase();
  if (query.includes("pizza")) return "/pizza.png";
  if (query.includes("burger")) return "/burger.png";
  if (query.includes("biryani") || query.includes("pulao")) return "/Biryani.png";
  if (query.includes("tandoor") || query.includes("tikka") || query.includes("kebab")) return "/Tanduri.png";
  if (
    query.includes("noodle") ||
    query.includes("chinese") ||
    query.includes("manchurian") ||
    query.includes("chowmein") ||
    query.includes("fried rice") ||
    query.includes("schezwan") ||
    query.includes("momos") ||
    query.includes("dragon")
  ) return "/chinese.png";
  if (
    query.includes("dosa") ||
    query.includes("idli") ||
    query.includes("vada") ||
    query.includes("uttapam") ||
    query.includes("sambar") ||
    query.includes("south indian")
  ) return "/south.png";
  if (
    query.includes("pasta") ||
    query.includes("macaroni") ||
    query.includes("spaghetti") ||
    query.includes("penne") ||
    query.includes("lasagna")
  ) return "/pasta.jpg";
  if (
    query.includes("sandwich") ||
    query.includes("toast") ||
    query.includes("sub") ||
    query.includes("panini")
  ) return "/sandwich.jpg";
  if (
    query.includes("wrap") ||
    query.includes("roll") ||
    query.includes("frankie") ||
    query.includes("burrito")
  ) return "/wrap.jpg";
  if (
    query.includes("salad") ||
    query.includes("healthy") ||
    query.includes("sprouts") ||
    query.includes("greens")
  ) return "/salad.jpg";
  if (
    query.includes("coffee") ||
    query.includes("latte") ||
    query.includes("cappuccino") ||
    query.includes("espresso") ||
    query.includes("mocha") ||
    query.includes("shake") ||
    query.includes("smoothie") ||
    query.includes("lassi") ||
    query.includes("beverage") ||
    query.includes("tea") ||
    query.includes("chai") ||
    query.includes("juice") ||
    query.includes("drink")
  ) return "/coffee.jpg";
  if (
    query.includes("cake") ||
    query.includes("dessert") ||
    query.includes("pastry") ||
    query.includes("ice cream") ||
    query.includes("brownie") ||
    query.includes("sweet") ||
    query.includes("halwa") ||
    query.includes("gulab")
  ) return "/dessert.jpg";
  if (
    query.includes("thali") ||
    query.includes("paneer") ||
    query.includes("curry") ||
    query.includes("dal") ||
    query.includes("mughlai") ||
    query.includes("punjabi") ||
    query.includes("north indian") ||
    query.includes("roti") ||
    query.includes("naan") ||
    query.includes("paratha")
  ) return "/royal.png";
  return "/food.png";
};

const updateImages = async () => {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB:", mongoose.connection.name);

    // 1. Update Restaurants
    const restaurants = await Restaurant.find();
    console.log(`Found ${restaurants.length} restaurants. Updating images...`);

    for (const r of restaurants) {
      const newImg = resolveRestaurantImage(r.name, r.cuisine, r.category);
      await Restaurant.updateOne({ _id: r._id }, { $set: { image: newImg } });
      console.log(`Restaurant: ${r.name} -> ${newImg}`);
    }

    // 2. Update Food Items
    const foods = await FoodItem.find();
    console.log(`Found ${foods.length} food items. Updating images...`);

    let pizzaCount = 0;
    let burgerCount = 0;
    let biryaniCount = 0;

    for (const f of foods) {
      const newImg = resolveFoodImage(f.name, f.category, f.subcategory);
      await FoodItem.updateOne({ _id: f._id }, { $set: { image: newImg } });
      if (newImg === "/pizza.png") pizzaCount++;
      if (newImg === "/burger.png") burgerCount++;
      if (newImg === "/Biryani.png") biryaniCount++;
    }

    console.log(`✅ Updated ${foods.length} food items:`);
    console.log(`   - Pizzas: ${pizzaCount} -> /pizza.png`);
    console.log(`   - Burgers: ${burgerCount} -> /burger.png`);
    console.log(`   - Biryanis: ${biryaniCount} -> /Biryani.png`);
    console.log("All restaurant and food images successfully updated to instant local assets!");

    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error("Update error:", err);
    await mongoose.connection.close();
    process.exit(1);
  }
};

updateImages();
