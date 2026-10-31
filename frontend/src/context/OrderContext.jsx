import { createContext, useContext, useEffect, useState } from "react";

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("orders");

    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  // Add new order
  const addOrder = (order) => {
    const newOrder = {
      id: `ORD${Date.now()}`,
      ...order,
      status: "Pending",
      createdAt: new Date().toLocaleString(),
    };

    setOrders((previousOrders) => [
      newOrder,
      ...previousOrders,
    ]);

    return newOrder;
  };

  // Update order status
  const updateOrderStatus = (orderId, status) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === orderId
          ? {
            ...order,
            status,
          }
          : order
      )
    );
  };

  // Cancel order
  const cancelOrder = (orderId) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === orderId
          ? {
            ...order,
            status: "Cancelled",
          }
          : order
      )
    );
  };

  // Delete order
  const deleteOrder = (orderId) => {
    setOrders((previousOrders) =>
      previousOrders.filter(
        (order) => order.id !== orderId
      )
    );
  };

  // Get single order
  const getOrderById = (orderId) => {
    return orders.find(
      (order) => order.id === orderId
    );
  };

  // Clear all orders
  const clearOrders = () => {
    setOrders([]);
  };

  // Order statistics
  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const completedOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  const cancelledOrders = orders.filter(
    (order) => order.status === "Cancelled"
  ).length;

  return (
    <OrderContext.Provider
      value={{
        orders,
        totalOrders,
        pendingOrders,
        completedOrders,
        cancelledOrders,
        addOrder,
        updateOrderStatus,
        cancelOrder,
        deleteOrder,
        getOrderById,
        clearOrders,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);

  if (!context) {
    throw new Error(
      "useOrders must be used inside OrderProvider"
    );
  }

  return context;
};

export default OrderContext;