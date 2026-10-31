// =====================================================
// QUICKBITE INSTANT IMAGE HELPER
// Maps food items & restaurants to instant local assets
// Zero network latency, instant rendering, accurate matching
// =====================================================

export const LOCAL_IMAGES = {
  // Core Dishes & Specials
  BUTTER_CHICKEN: "/butter_chicken.jpg",
  PANEER_TIKKA: "/paneer_tikka.jpg",
  DAL_MAKHANI: "/dal_makhani.jpg",
  GARLIC_NAAN: "/garlic_naan.jpg",
  CHOLE_BHATURE: "/chole_bhature.jpg",
  MOMOS: "/momos.jpg",
  FRENCH_FRIES: "/french_fries.jpg",
  GARLIC_BREAD: "/garlic_bread.jpg",
  CHICKEN_WINGS: "/chicken_wings.jpg",
  CHILLI_CHICKEN: "/chilli_chicken.jpg",
  VEG_MANCHURIAN: "/veg_manchurian.jpg",
  VEG_FRIED_RICE: "/veg_fried_rice.jpg",
  PEPPERONI_PIZZA: "/pepperoni_pizza.jpg",
  FARMHOUSE_PIZZA: "/farmhouse_pizza.jpg",
  CRISPY_BURGER: "/crispy_chicken_burger.jpg",
  MANGO_LASSI: "/mango_lassi.jpg",
  GULAB_JAMUN: "/gulab_jamun.jpg",
  SAMOSA: "/samosa.jpg",
  HUMMUS_PLATTER: "/hummus_platter.jpg",
  TOMATO_SOUP: "/tomato_soup.jpg",
  CHICKEN_NUGGETS: "/chicken_nuggets.jpg",
  PANCAKES: "/pancakes.jpg",
  PANEER_BUTTER_MASALA: "/paneer_butter_masala.jpg",
  HAKKA_NOODLES: "/hakka_noodles.jpg",
  RAJMA_CHAWAL: "/rajma_chawal.jpg",
  AMRITSARI_KULCHA: "/amritsari_kulcha.jpg",

  // Distinct Biryanis
  CHICKEN_BIRYANI: "/chicken_biryani.jpg",
  MUTTON_BIRYANI: "/mutton_biryani.jpg",
  VEG_BIRYANI: "/veg_biryani.jpg",
  BIRYANI: "/chicken_biryani.jpg",

  // Distinct Coffee & Cafe Beverages
  HOT_CAPPUCCINO: "/cappuccino.jpg",
  COFFEE: "/coffee.jpg", // Iced Cold Coffee with ice cubes & straw
  FILTER_COFFEE: "/filter_coffee.jpg",

  // Gourmet Cafe & Bakery
  BELGIAN_WAFFLE: "/belgian_waffle.jpg",
  BLUEBERRY_CHEESECAKE: "/blueberry_cheesecake.jpg",
  DESSERT: "/dessert.jpg", // Chocolate Brownie

  // Healthy & Italian Specials
  QUINOA_BOWL: "/quinoa_bowl.jpg",
  BRUSCHETTA: "/bruschetta.jpg",
  MUTTON_ROGAN_JOSH: "/mutton_rogan_josh.jpg",

  // South Indian Specials
  DOSA: "/masala_dosa.jpg",
  IDLI: "/idli_sambar.jpg",
  VADA: "/medu_vada.jpg",
  UTTAPAM: "/uttapam.jpg",
  PONGAL: "/pongal.jpg",
  UPMA: "/upma.jpg",
  LEMON_RICE: "/lemon_rice.jpg",
  CURD_RICE: "/curd_rice.jpg",

  // Fast Food & Categories
  PIZZA: "/pizza.png",
  BURGER: "/burger.png",
  CHINESE: "/chinese.png",
  SOUTH_INDIAN: "/south.png",
  TANDOORI: "/Tanduri.png",
  ROYAL: "/royal.png",
  SPICE_GARDEN: "/Spice Garden.png",
  PASTA: "/pasta.jpg",
  SANDWICH: "/sandwich.jpg",
  WRAP: "/wrap.jpg",
  SALAD: "/salad.jpg",
  DEFAULT_FOOD: "/butter_chicken.jpg",
};

/**
 * Preload all core food and restaurant images into browser memory.
 * Guarantees zero-delay, instant rendering on any page.
 */
export const preloadAppImages = () => {
  if (typeof window === "undefined") return;

  const imagesToPreload = Object.values(LOCAL_IMAGES);
  imagesToPreload.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
};

/**
 * Resolves the instant matching local image for any food item.
 * Supports both signatures:
 *   getFoodImage(foodObject)
 *   getFoodImage(itemName, itemImageOrCategory, subcategory)
 *
 * @param {Object|string} foodOrName - Food item object or food name string
 * @param {string} [category] - Optional category or existing image URL
 * @param {string} [subcategory] - Optional subcategory
 * @returns {string} URL of the matching image
 */
export const getFoodImage = (foodOrName, category = "", subcategory = "") => {
  let name = "";
  let cat = category;
  let sub = subcategory;
  let existingImage = "";

  if (typeof foodOrName === "object" && foodOrName !== null) {
    name = foodOrName.name || "";
    cat = foodOrName.category || cat;
    sub = foodOrName.subcategory || sub;
    existingImage = foodOrName.image || foodOrName.imageUrl || "";
  } else if (typeof foodOrName === "string") {
    name = foodOrName;
    // If second arg looks like an image path, treat it as existingImage
    if (typeof category === "string" && (category.startsWith("/") || category.startsWith("http"))) {
      existingImage = category;
      cat = "";
    }
  }

  // If pointing to a valid specific local image (excluding generic placeholders & logo files)
  const genericPlaceholders = [
    "/food.png",
    "/royal.png",
    "/Spice Garden.png",
    "/Spice.png",
    "/default-food",
    "/default-restaurant",
  ];

  const isGeneric = genericPlaceholders.some((p) =>
    existingImage && existingImage.includes(p)
  );

  // If already pointing to an existing specific high-res local asset, keep it
  if (
    existingImage &&
    typeof existingImage === "string" &&
    existingImage.startsWith("/") &&
    !isGeneric
  ) {
    return existingImage;
  }

  const query = `${name} ${cat} ${sub}`.toLowerCase();

  // 1. Cappuccino (Warm ceramic cup with latte art - distinct from cold coffee)
  if (query.includes("cappuccino")) {
    return LOCAL_IMAGES.HOT_CAPPUCCINO;
  }

  // 2. Cold / Iced Coffee & Cafe Shakes
  if (query.includes("iced") || query.includes("cold coffee") || query.includes("frappe")) {
    return LOCAL_IMAGES.COFFEE;
  }

  // 3. Filter Coffee
  if (query.includes("filter coffee")) {
    return LOCAL_IMAGES.FILTER_COFFEE;
  }

  // 4. Distinct Biryanis
  if (query.includes("mutton biryani") || query.includes("gosht biryani")) {
    return LOCAL_IMAGES.MUTTON_BIRYANI;
  }
  if (query.includes("veg biryani") || query.includes("fragrant veg dum biryani") || query.includes("paneer biryani") || query.includes("vegetable biryani")) {
    return LOCAL_IMAGES.VEG_BIRYANI;
  }
  if (query.includes("biryani") || query.includes("pulao")) {
    return LOCAL_IMAGES.CHICKEN_BIRYANI;
  }

  // 5. Gulab Jamun (Authentic sweet milk dumplings in sugar syrup)
  if (query.includes("gulab") || query.includes("jamun")) {
    return LOCAL_IMAGES.GULAB_JAMUN;
  }

  // 6. Samosa & Samosa Chaat
  if (query.includes("samosa")) {
    return LOCAL_IMAGES.SAMOSA;
  }

  // 7. Waffles & Cheesecakes
  if (query.includes("waffle")) {
    return LOCAL_IMAGES.BELGIAN_WAFFLE;
  }
  if (query.includes("cheesecake")) {
    return LOCAL_IMAGES.BLUEBERRY_CHEESECAKE;
  }

  // 8. Quinoa Bowls
  if (query.includes("quinoa") || query.includes("buddha bowl")) {
    return LOCAL_IMAGES.QUINOA_BOWL;
  }

  // 9. Italian Bruschetta
  if (query.includes("bruschetta")) {
    return LOCAL_IMAGES.BRUSCHETTA;
  }

  // 10. Mutton Rogan Josh
  if (query.includes("rogan josh")) {
    return LOCAL_IMAGES.MUTTON_ROGAN_JOSH;
  }

  // 11. Butter Chicken
  if (query.includes("butter chicken") || query.includes("murgh makhani") || query.includes("chicken curry") || query.includes("chicken korma") || query.includes("mutton curry")) {
    return LOCAL_IMAGES.BUTTER_CHICKEN;
  }

  // 12. Paneer Butter Masala / Shahi Paneer
  if (
    query.includes("paneer butter") ||
    query.includes("shahi paneer") ||
    query.includes("paneer masala") ||
    query.includes("paneer lababdar") ||
    query.includes("malai kofta") ||
    query.includes("kadai paneer")
  ) {
    return LOCAL_IMAGES.PANEER_BUTTER_MASALA;
  }

  // 13. Paneer Tikka (Appetizer / Grilled)
  if (query.includes("paneer tikka")) {
    return LOCAL_IMAGES.PANEER_TIKKA;
  }

  // 14. Dal Makhani & Dal Tadka
  if (query.includes("dal makhani") || query.includes("dal tadka") || query.includes("dal fry") || query.includes("yellow dal")) {
    return LOCAL_IMAGES.DAL_MAKHANI;
  }

  // 15. Chole Bhature
  if (query.includes("bhature") || query.includes("bhatura") || query.includes("chole")) {
    return LOCAL_IMAGES.CHOLE_BHATURE;
  }

  // 16. Amritsari Kulcha
  if (query.includes("kulcha")) {
    return LOCAL_IMAGES.AMRITSARI_KULCHA;
  }

  // 17. Rajma Chawal
  if (query.includes("rajma")) {
    return LOCAL_IMAGES.RAJMA_CHAWAL;
  }

  // 18. Breads: Naan, Roti, Paratha
  if (
    query.includes("naan") ||
    query.includes("roti") ||
    query.includes("paratha") ||
    query.includes("bread")
  ) {
    return LOCAL_IMAGES.GARLIC_NAAN;
  }

  // 19. Momos / Dim Sum
  if (query.includes("momo") || query.includes("dim sum") || query.includes("dumpling")) {
    return LOCAL_IMAGES.MOMOS;
  }

  // 20. Garlic Bread
  if (query.includes("garlic bread")) {
    return LOCAL_IMAGES.GARLIC_BREAD;
  }

  // 21. French Fries
  if (query.includes("fries") || query.includes("french fry") || query.includes("onion ring")) {
    return LOCAL_IMAGES.FRENCH_FRIES;
  }

  // 22. Chicken Wings
  if (query.includes("wing") || query.includes("chicken wings") || query.includes("bbq wings")) {
    return LOCAL_IMAGES.CHICKEN_WINGS;
  }

  // 23. Chicken Nuggets
  if (query.includes("nugget")) {
    return LOCAL_IMAGES.CHICKEN_NUGGETS;
  }

  // 24. Chilli Chicken & Chilli Paneer
  if (
    query.includes("chilli chicken") ||
    query.includes("chilli paneer") ||
    query.includes("paneer chilli") ||
    query.includes("chicken chilli") ||
    query.includes("crispy corn") ||
    query.includes("honey chilli")
  ) {
    return LOCAL_IMAGES.CHILLI_CHICKEN;
  }

  // 25. Manchurian
  if (query.includes("manchurian")) {
    return LOCAL_IMAGES.VEG_MANCHURIAN;
  }

  // 26. Fried Rice
  if (query.includes("fried rice") || query.includes("schezwan rice") || query.includes("jeera rice")) {
    return LOCAL_IMAGES.VEG_FRIED_RICE;
  }

  // 27. Hakka Noodles / Chowmein
  if (query.includes("noodle") || query.includes("chowmein") || query.includes("hakka")) {
    return LOCAL_IMAGES.HAKKA_NOODLES;
  }

  // 28. Pizzas (Specific Matching)
  if (query.includes("pepperoni")) {
    return LOCAL_IMAGES.PEPPERONI_PIZZA;
  }
  if (query.includes("farmhouse") || query.includes("supreme") || query.includes("veggie pizza")) {
    return LOCAL_IMAGES.FARMHOUSE_PIZZA;
  }
  if (query.includes("pizza")) {
    return LOCAL_IMAGES.PIZZA;
  }

  // 29. Burgers (Specific Matching)
  if (query.includes("chicken burger") || query.includes("crispy burger") || query.includes("double chicken")) {
    return LOCAL_IMAGES.CRISPY_BURGER;
  }
  if (query.includes("burger")) {
    return LOCAL_IMAGES.BURGER;
  }

  // 30. Mango Lassi & Lassi
  if (query.includes("lassi") || query.includes("smoothie")) {
    return LOCAL_IMAGES.MANGO_LASSI;
  }

  // 31. Hummus Platter
  if (query.includes("hummus")) {
    return LOCAL_IMAGES.HUMMUS_PLATTER;
  }

  // 32. Soups
  if (query.includes("soup")) {
    return LOCAL_IMAGES.TOMATO_SOUP;
  }

  // 33. Pancakes
  if (query.includes("pancake")) {
    return LOCAL_IMAGES.PANCAKES;
  }

  // 34. Tandoori Chicken & Tikka
  if (query.includes("tandoor") || query.includes("tikka") || query.includes("kebab") || query.includes("chicken 65")) {
    return LOCAL_IMAGES.TANDOORI;
  }

  // 35. South Indian Dishes
  if (query.includes("dosa")) return LOCAL_IMAGES.DOSA;
  if (query.includes("idli")) return LOCAL_IMAGES.IDLI;
  if (query.includes("vada")) return LOCAL_IMAGES.VADA;
  if (query.includes("uttapam")) return LOCAL_IMAGES.UTTAPAM;
  if (query.includes("pongal")) return LOCAL_IMAGES.PONGAL;
  if (query.includes("upma")) return LOCAL_IMAGES.UPMA;
  if (query.includes("curd rice")) return LOCAL_IMAGES.CURD_RICE;
  if (query.includes("lemon rice") || query.includes("tamarind rice")) return LOCAL_IMAGES.LEMON_RICE;
  if (query.includes("south indian") || query.includes("sambar")) return LOCAL_IMAGES.SOUTH_INDIAN;

  // 36. Pasta
  if (
    query.includes("pasta") ||
    query.includes("macaroni") ||
    query.includes("spaghetti") ||
    query.includes("penne") ||
    query.includes("lasagna") ||
    query.includes("alfredo") ||
    query.includes("arrabbiata")
  ) {
    return LOCAL_IMAGES.PASTA;
  }

  // 37. Sandwich & Toast
  if (query.includes("sandwich") || query.includes("toast") || query.includes("panini")) {
    return LOCAL_IMAGES.SANDWICH;
  }

  // 38. Wraps & Rolls
  if (query.includes("wrap") || query.includes("roll") || query.includes("frankie") || query.includes("burrito") || query.includes("spring roll")) {
    return LOCAL_IMAGES.WRAP;
  }

  // 39. Salads
  if (query.includes("salad") || query.includes("bowl") || query.includes("greens")) {
    return LOCAL_IMAGES.SALAD;
  }

  // 40. General Coffee / Shakes
  if (
    query.includes("coffee") ||
    query.includes("latte") ||
    query.includes("espresso") ||
    query.includes("mocha") ||
    query.includes("shake") ||
    query.includes("tea") ||
    query.includes("chai")
  ) {
    return LOCAL_IMAGES.COFFEE;
  }

  // 41. Cakes & Brownies
  if (query.includes("cake") || query.includes("brownie") || query.includes("dessert") || query.includes("pastry") || query.includes("ice cream")) {
    return LOCAL_IMAGES.DESSERT;
  }

  // 42. Indian Thali / Main Course
  if (query.includes("thali") || query.includes("punjabi") || query.includes("mughlai")) {
    return LOCAL_IMAGES.BUTTER_CHICKEN;
  }

  // Default clean mouthwatering food image
  return LOCAL_IMAGES.DEFAULT_FOOD;
};

/**
 * Resolves the instant matching local image for any restaurant.
 * @param {Object|string} restaurantOrName - Restaurant object or restaurant name string
 * @param {string} [cuisine] - Optional cuisine
 * @param {string} [category] - Optional category
 * @returns {string} URL of the matching image
 */
export const getRestaurantImage = (
  restaurantOrName,
  cuisine = "",
  category = ""
) => {
  let name = "";
  let cuis = cuisine;
  let cat = category;
  let sub = "";
  let existingImage = "";

  if (typeof restaurantOrName === "object" && restaurantOrName !== null) {
    name = restaurantOrName.name || "";
    cuis = restaurantOrName.cuisine || cuis;
    cat = restaurantOrName.category || cat;
    sub = restaurantOrName.subcategory || "";
    existingImage = restaurantOrName.image || "";
  } else if (typeof restaurantOrName === "string") {
    name = restaurantOrName;
  }

  if (
    existingImage &&
    typeof existingImage === "string" &&
    existingImage.startsWith("/") &&
    !existingImage.includes("default-restaurant") &&
    existingImage !== "/food.png"
  ) {
    return existingImage;
  }

  const query = `${name} ${cuis} ${cat} ${sub}`.toLowerCase();

  if (query.includes("pizza palace") || query.includes("pizza")) {
    return LOCAL_IMAGES.PEPPERONI_PIZZA;
  }

  if (query.includes("burger hub") || query.includes("burger")) {
    return LOCAL_IMAGES.CRISPY_BURGER;
  }

  if (query.includes("biryani junction") || query.includes("biryani")) {
    return LOCAL_IMAGES.CHICKEN_BIRYANI;
  }

  if (query.includes("south indian")) {
    return LOCAL_IMAGES.DOSA;
  }

  if (query.includes("dragon bowl") || query.includes("chinese")) {
    return LOCAL_IMAGES.MOMOS;
  }

  if (query.includes("spice garden")) {
    return LOCAL_IMAGES.BUTTER_CHICKEN;
  }

  if (query.includes("royal spice") || query.includes("mughlai")) {
    return LOCAL_IMAGES.BUTTER_CHICKEN;
  }

  if (query.includes("urban tadka") || query.includes("punjabi")) {
    return LOCAL_IMAGES.CHOLE_BHATURE;
  }

  if (query.includes("italian corner") || query.includes("italian")) {
    return LOCAL_IMAGES.PASTA;
  }

  if (query.includes("green leaf") || query.includes("healthy")) {
    return LOCAL_IMAGES.SALAD;
  }

  if (query.includes("cafe mocha") || query.includes("cafe") || query.includes("coffee")) {
    return LOCAL_IMAGES.HOT_CAPPUCCINO;
  }

  if (query.includes("the food factory")) {
    return LOCAL_IMAGES.CHILLI_CHICKEN;
  }

  // Fallback to appetizing dish image
  return LOCAL_IMAGES.BUTTER_CHICKEN;
};

/**
 * Image error handler that safely falls back to a guaranteed local matching image.
 */
export const handleFoodImageError = (e, foodItem) => {
  if (!e || !e.currentTarget) return;
  e.currentTarget.onerror = null;
  e.currentTarget.src = getFoodImage(foodItem);
};

export const handleRestaurantImageError = (e, restaurant) => {
  if (!e || !e.currentTarget) return;
  e.currentTarget.onerror = null;
  e.currentTarget.src = getRestaurantImage(restaurant);
};

/**
 * Generic image URL resolver helper
 */
export const getImageUrl = (imageOrFood) => {
  if (!imageOrFood) return LOCAL_IMAGES.DEFAULT_FOOD;
  if (typeof imageOrFood === "string") {
    if (imageOrFood.startsWith("/") || imageOrFood.startsWith("http")) {
      return imageOrFood;
    }
  }
  return getFoodImage(imageOrFood);
};

export default getImageUrl;
