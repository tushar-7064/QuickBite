export const APP_NAME = "AI Food Delivery";

export const DELIVERY_FEE = 40;

export const FREE_DELIVERY_MINIMUM = 500;

export const TAX_RATE = 0.05;

export const ORDER_STATUS = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  PREPARING: "Preparing",
  READY: "Ready",
  ASSIGNED: "Assigned",
  PICKED_UP: "Picked Up",
  OUT_FOR_DELIVERY: "Out for Delivery",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

export const USER_ROLES = {
  CUSTOMER: "customer",
  ADMIN: "admin",
  RESTAURANT: "restaurant",
  DELIVERY: "delivery",
};

export const PAYMENT_STATUS = {
  PENDING: "Pending",
  SUCCESS: "Success",
  FAILED: "Failed",
  REFUNDED: "Refunded",
};

export const PAYMENT_METHODS = {
  COD: "Cash on Delivery",
  UPI: "UPI",
  CARD: "Card",
  NET_BANKING: "Net Banking",
};

export const STORAGE_KEYS = {
  USER: "user",
  CART: "cart",
  ORDERS: "orders",
  WISHLIST: "wishlist",
  THEME: "theme",
};

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  RESTAURANTS: "/restaurants",
  CART: "/cart",
  CHECKOUT: "/checkout",
  ORDERS: "/orders",
  PROFILE: "/profile",
  WISHLIST: "/wishlist",
  AI: "/ai",

  ADMIN_LOGIN: "/admin/login",
  ADMIN_DASHBOARD: "/admin/dashboard",
  ADMIN_USERS: "/admin/users",
  ADMIN_RESTAURANTS: "/admin/restaurants",
  ADMIN_FOODS: "/admin/foods",
  ADMIN_ORDERS: "/admin/orders",
  ADMIN_COUPONS: "/admin/coupons",
  ADMIN_REPORTS: "/admin/reports",

  RESTAURANT_DASHBOARD: "/restaurant/dashboard",
  RESTAURANT_ADD_FOOD: "/restaurant/add-food",
  RESTAURANT_MANAGE_FOOD: "/restaurant/manage-food",
  RESTAURANT_ORDERS: "/restaurant/orders",

  DELIVERY_DASHBOARD: "/delivery/dashboard",
  DELIVERY_ASSIGNED: "/delivery/assigned-orders",
  DELIVERY_HISTORY: "/delivery/history",
};

export const FOOD_CATEGORIES = [
  "Burger",
  "Pizza",
  "Indian",
  "Chinese",
  "Italian",
  "Fast Food",
  "Desserts",
  "Beverages",
];

export const ORDER_STATUS_LIST = Object.values(ORDER_STATUS);

export const USER_ROLE_LIST = Object.values(USER_ROLES);

export const PAYMENT_METHOD_LIST = Object.values(PAYMENT_METHODS);