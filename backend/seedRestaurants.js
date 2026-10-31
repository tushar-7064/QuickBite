const mongoose = require("mongoose");
require("dotenv").config();

const Restaurant = require("./models/Restaurant");

// =====================================================
// MONGODB CONNECTION
// =====================================================

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("❌ MONGO_URI is missing in .env");
  process.exit(1);
}

// =====================================================
// RESTAURANT SEED DATA
// =====================================================

const restaurants = [
  {
    name: "Italian Corner",
    image: "/pasta.jpg",
    category: "Italian",
    subcategory: "Pasta",
    cuisine: "Italian, Pasta",
    rating: 4.8,
    time: "25-30 min",
    delivery: "Free Delivery",
    location: "Kothrud, Pune",
    price: 360,
    status: "Active",
  },

  {
    name: "Biryani Junction",
    image: "/Biryani.png",
    category: "Indian",
    subcategory: "Biryani",
    cuisine: "Indian, Biryani",
    rating: 4.9,
    time: "30-35 min",
    delivery: "Free Delivery",
    location: "Hadapsar, Pune",
    price: 360,
    status: "Active",
  },

  {
    name: "South Indian House",
    image: "/masala_dosa.jpg",
    category: "South Indian",
    subcategory: "Dosa & Idli",
    cuisine: "South Indian",
    rating: 4.9,
    time: "20-25 min",
    delivery: "Free Delivery",
    location: "Viman Nagar, Pune",
    price: 240,
    status: "Active",
  },

  {
    name: "Dragon Bowl",
    image: "/momos.jpg",
    category: "Chinese",
    subcategory: "Noodles & Rice",
    cuisine: "Chinese, Asian",
    rating: 4.8,
    time: "25-30 min",
    delivery: "Free Delivery",
    location: "Hinjewadi, Pune",
    price: 320,
    status: "Active",
  },

  {
    name: "Green Leaf",
    image: "/salad.jpg",
    category: "Healthy",
    subcategory: "Vegetarian",
    cuisine: "Healthy, Vegetarian",
    rating: 4.8,
    time: "20-25 min",
    delivery: "Free Delivery",
    location: "Baner, Pune",
    price: 300,
    status: "Active",
  },

  {
    name: "Cafe Mocha",
    image: "/pancakes.jpg",
    category: "Cafe",
    subcategory: "Coffee & Continental",
    cuisine: "Cafe, Continental",
    rating: 4.7,
    time: "15-20 min",
    delivery: "Free Delivery",
    location: "Koregaon Park, Pune",
    price: 350,
    status: "Active",
  },

  {
    name: "Burger Hub",
    image: "/crispy_chicken_burger.jpg",
    category: "Fast Food",
    subcategory: "Burgers",
    cuisine: "Burgers, Fast Food",
    rating: 4.7,
    time: "20-25 min",
    delivery: "Free Delivery",
    location: "Hinjewadi, Pune",
    price: 280,
    status: "Active",
  },

  {
    name: "Royal Spice",
    image: "/butter_chicken.jpg",
    category: "Indian",
    subcategory: "Mughlai",
    cuisine: "Indian, Mughlai",
    rating: 4.8,
    time: "30-35 min",
    delivery: "Free Delivery",
    location: "Wakad, Pune",
    price: 450,
    status: "Active",
  },

  {
    name: "The Food Factory",
    image: "/chilli_chicken.jpg",
    category: "Indian",
    subcategory: "Chinese",
    cuisine: "Indian, Chinese",
    rating: 4.7,
    time: "25-30 min",
    delivery: "Free Delivery",
    location: "Baner, Pune",
    price: 340,
    status: "Active",
  },

  {
    name: "Spice Garden",
    image: "/butter_chicken.jpg",
    category: "Indian",
    subcategory: "North Indian",
    cuisine: "Indian, North Indian",
    rating: 4.8,
    time: "30-35 min",
    delivery: "Free Delivery",
    location: "Kothrud, Pune",
    price: 380,
    status: "Active",
  },

  {
    name: "Urban Tadka",
    image: "/chole_bhature.jpg",
    category: "Indian",
    subcategory: "Punjabi",
    cuisine: "Indian, Punjabi",
    rating: 4.7,
    time: "25-30 min",
    delivery: "Free Delivery",
    location: "Hadapsar, Pune",
    price: 320,
    status: "Active",
  },

  {
    name: "Pizza Palace",
    image: "/pepperoni_pizza.jpg",
    category: "Italian",
    subcategory: "Pizza",
    cuisine: "Italian, Pizza",
    rating: 4.8,
    time: "20-25 min",
    delivery: "Free Delivery",
    location: "Aundh, Pune",
    price: 350,
    status: "Active",
  },
];

// =====================================================
// SEED DATABASE
// =====================================================

const seedRestaurants = async () => {
  try {
    console.log("=================================");
    console.log("🌱 Starting restaurant seed...");
    console.log("=================================");

    await mongoose.connect(MONGO_URI);

    console.log("✅ MongoDB connected");
    console.log(
      "Database:",
      mongoose.connection.name
    );

    // -----------------------------------------------
    // DELETE OLD RESTAURANTS
    // -----------------------------------------------

    await Restaurant.deleteMany({});

    console.log("🗑️ Old restaurants deleted");

    // -----------------------------------------------
    // INSERT NEW RESTAURANTS
    // -----------------------------------------------

    const insertedRestaurants =
      await Restaurant.insertMany(restaurants);

    console.log(
      `✅ ${insertedRestaurants.length} restaurants inserted`
    );

    // -----------------------------------------------
    // SHOW INSERTED DATA
    // -----------------------------------------------

    insertedRestaurants.forEach(
      (restaurant, index) => {
        console.log(
          `${index + 1}. ${restaurant.name} | ${restaurant.category} | ${restaurant.subcategory}`
        );
      }
    );

    console.log("=================================");
    console.log("🎉 Restaurant seed completed");
    console.log("=================================");

    await mongoose.connection.close();

    console.log("🔌 MongoDB connection closed");

    process.exit(0);
  } catch (error) {
    console.error("=================================");
    console.error("❌ Restaurant seed failed");
    console.error("=================================");

    console.error(error);

    await mongoose.connection.close();

    process.exit(1);
  }
};

// =====================================================
// RUN SEED
// =====================================================

seedRestaurants();