
const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const authMiddleware = require("../middleware/authMiddleware");

// =====================================================
// CREATE ORDER
// POST /api/orders
// =====================================================
router.post("/", authMiddleware, async (req, res) => {
  try {
    console.log("=================================");
    console.log("➡️ POST /api/orders");
    console.log("📦 Request body:", JSON.stringify(req.body, null, 2));

    const {
      customer,
      items,
      subtotal,
      deliveryFee,
      taxes,
      total,
      paymentMethod,
      paymentStatus,
      paymentId,
      razorpayOrderId,
      address,
      status,
    } = req.body;

    // Validate items
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order items are required.",
      });
    }

    // Validate and convert amounts
    const numericSubtotal = Number(subtotal);
    const numericDeliveryFee = Number(deliveryFee);
    const numericTaxes = Number(taxes);
    const numericTotal = Number(total);

    if (
      !Number.isFinite(numericSubtotal) ||
      numericSubtotal < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid subtotal.",
      });
    }

    if (
      !Number.isFinite(numericDeliveryFee) ||
      numericDeliveryFee < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid delivery fee.",
      });
    }

    if (
      !Number.isFinite(numericTaxes) ||
      numericTaxes < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid taxes.",
      });
    }

    if (
      !Number.isFinite(numericTotal) ||
      numericTotal <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid order total.",
      });
    }

    // Format and validate items
    const formattedItems = items.map((item, index) => {
      const itemId =
        item.id || item._id || `item_${Date.now()}_${index}`;

      const itemName = item.name || item.title || "Food Item";
      const itemPrice = Number(item.price);
      const itemQuantity = Number(item.quantity ?? 1);

      if (!Number.isFinite(itemPrice) || itemPrice < 0) {
        throw new Error(`Invalid price for item: ${itemName}`);
      }

      if (
        !Number.isFinite(itemQuantity) ||
        itemQuantity < 1
      ) {
        throw new Error(`Invalid quantity for item: ${itemName}`);
      }

      return {
        id: String(itemId),
        name: itemName,
        price: itemPrice,
        quantity: itemQuantity,
        image: item.image || item.img || "",
        restaurant:
          item.restaurant || item.restaurantName || "QuickBite",
      };
    });

    // Format delivery address
    const formattedAddress = {
      name: address?.name || customer?.name || "",
      contact:
        address?.contact ||
        address?.phone ||
        customer?.phone ||
        "",
      building: address?.building || "",
      address: address?.address || "",
      location: address?.location || address?.city || "Pune",
      addressType: address?.addressType || "Home",
      city: address?.city || "Pune",
      state: address?.state || "Maharashtra",
      pincode: address?.pincode || "",
      someoneElse: Boolean(address?.someoneElse),
    };

    // Validate payment status
    const allowedPaymentStatuses = [
      "Pending",
      "Paid",
      "Failed",
      "Refunded",
    ];

    const finalPaymentStatus =
      allowedPaymentStatuses.includes(paymentStatus)
        ? paymentStatus
        : "Paid";

    // Validate order status
    const allowedOrderStatuses = [
      "New",
      "Confirmed",
      "Preparing",
      "Ready",
      "Out for Delivery",
      "Delivered",
      "Cancelled",
    ];

    const finalOrderStatus =
      allowedOrderStatuses.includes(status) ? status : "New";

    // Generate a unique order number
    let orderNumber;
    let isUnique = false;

    while (!isUnique) {
      const datePart = new Date()
        .toISOString()
        .slice(0, 10)
        .replace(/-/g, "");

      const randomPart = Math.floor(
        100000 + Math.random() * 900000
      );

      orderNumber = `QB-${datePart}-${randomPart}`;

      const existingOrder = await Order.findOne({
        orderNumber,
      }).lean();

      if (!existingOrder) {
        isUnique = true;
      }
    }

    // Create order
    // IMPORTANT: use the authenticated user's ID, not req.body.userId.
    const authenticatedUserId =
      req.user?.userId || req.user?.id || req.user?._id;

    if (!authenticatedUserId) {
      return res.status(401).json({
        success: false,
        message:
          "Unable to identify the logged-in user. Please sign in again.",
      });
    }

    const order = await Order.create({
      orderNumber,
      userId: authenticatedUserId,

      customer: {
        name: customer?.name || address?.name || "",
        email: customer?.email || "",
        phone:
          customer?.phone ||
          address?.contact ||
          address?.phone ||
          "",
      },

      items: formattedItems,
      subtotal: numericSubtotal,
      deliveryFee: numericDeliveryFee,
      taxes: numericTaxes,
      total: numericTotal,

      paymentMethod: paymentMethod || "Online Payment",
      paymentStatus: finalPaymentStatus,
      paymentId: paymentId || "",
      razorpayOrderId: razorpayOrderId || "",

      address: formattedAddress,
      status: finalOrderStatus,
    });

    console.log("=================================");
    console.log("✅ ORDER CREATED SUCCESSFULLY");
    console.log("Order Number:", order.orderNumber);
    console.log("Mongo ID:", order._id);
    console.log("Customer:", order.customer?.name);
    console.log("Total:", order.total);
    console.log("Payment ID:", order.paymentId);
    console.log("Payment Status:", order.paymentStatus);
    console.log("Order Status:", order.status);
    console.log("=================================");

    return res.status(201).json({
      success: true,
      message: "Order created successfully.",
      order,
    });
  } catch (error) {
    console.error("❌ CREATE ORDER ERROR");
    console.error("Name:", error.name);
    console.error("Message:", error.message);
    console.error("Code:", error.code);
    console.error("Errors:", error.errors);
    console.error("Stack:", error.stack);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to create order.",
      error: error.name || "OrderCreationError",
      code: error.code || null,
      validationErrors: error.errors
        ? Object.keys(error.errors).map((key) => ({
            field: key,
            message: error.errors[key].message,
          }))
        : [],
    });
  }
});

// =====================================================
// GET ALL ORDERS
// GET /api/orders
// Intended for an authorized admin
// =====================================================
router.get("/", authMiddleware, async (req, res) => {
  try {
    // Adjust this check to match your authMiddleware's role format.
    const userRole = req.user?.role;

    if (userRole !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access required.",
      });
    }

    const orders = await Order.find()
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    console.error("❌ Get all orders error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch orders.",
    });
  }
});

// =====================================================
// GET LOGGED-IN CUSTOMER'S ORDERS
// GET /api/orders/my-orders
// =====================================================
router.get("/my-orders", authMiddleware, async (req, res) => {
  try {
    const authenticatedUserId =
      req.user?.userId || req.user?.id || req.user?._id;

    if (!authenticatedUserId && !req.user?.email) {
      return res.status(401).json({
        success: false,
        message: "Please sign in again.",
      });
    }

    const mongoose = require("mongoose");
    const queryConditions = [];

    if (authenticatedUserId) {
      queryConditions.push({ userId: String(authenticatedUserId) });
      if (mongoose.Types.ObjectId.isValid(authenticatedUserId)) {
        queryConditions.push({
          userId: new mongoose.Types.ObjectId(authenticatedUserId),
        });
      }
    }

    if (req.user?.email) {
      queryConditions.push({ "customer.email": req.user.email });
    }

    const orders = await Order.find({
      $or: queryConditions,
    })
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    console.error("❌ Get customer orders error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch your orders.",
    });
  }
});

// =====================================================
// GET SINGLE ORDER
// GET /api/orders/:id
// =====================================================
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const authenticatedUserId =
      req.user?.userId || req.user?.id || req.user?._id;

    const mongoose = require("mongoose");
    let order = null;

    if (mongoose.Types.ObjectId.isValid(req.params.id)) {
      order = await Order.findById(req.params.id).lean();
    }

    if (!order) {
      order = await Order.findOne({ orderNumber: req.params.id }).lean();
    }

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    const isAdmin = req.user?.role === "admin";
    const isOwner =
      (authenticatedUserId &&
        String(order.userId) === String(authenticatedUserId)) ||
      (req.user?.email && order.customer?.email === req.user.email);

    if (!isAdmin && !isOwner) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to view this order.",
      });
    }

    return res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    console.error("❌ Get single order error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch order.",
    });
  }
});

// =====================================================
// UPDATE ORDER STATUS
// PATCH /api/orders/:id/status
// Admin only
// =====================================================
router.patch("/:id/status", authMiddleware, async (req, res) => {
  try {
    if (req.user?.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access required.",
      });
    }

    const { status } = req.body;

    const allowedStatuses = [
      "New",
      "Confirmed",
      "Preparing",
      "Ready",
      "Out for Delivery",
      "Delivered",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status.",
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    console.log(`✅ ${order.orderNumber} status → ${status}`);

    return res.status(200).json({
      success: true,
      message: "Order status updated successfully.",
      order,
    });
  } catch (error) {
    console.error("❌ Update order status error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update order status.",
    });
  }
});

// =====================================================
// DELETE ORDER
// DELETE /api/orders/:id
// Admin only
// =====================================================
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    if (req.user?.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access required.",
      });
    }

    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Order deleted successfully.",
    });
  } catch (error) {
    console.error("❌ Delete order error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete order.",
    });
  }
});

module.exports = router;

