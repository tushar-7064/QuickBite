import apiRequest from "./api";

const getOrders = async () => {
  return apiRequest("/orders");
};

const getOrderById = async (id) => {
  return apiRequest(`/orders/${id}`);
};

const createOrder = async (orderData) => {
  return apiRequest("/orders", {
    method: "POST",
    body: JSON.stringify(orderData),
  });
};

const updateOrderStatus = async (id, status) => {
  return apiRequest(`/orders/${id}/status`, {
    method: "PUT",
    body: JSON.stringify({
      status,
    }),
  });
};

const cancelOrder = async (id) => {
  return apiRequest(`/orders/${id}/cancel`, {
    method: "PUT",
  });
};

const deleteOrder = async (id) => {
  return apiRequest(`/orders/${id}`, {
    method: "DELETE",
  });
};

const orderService = {
  getOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  cancelOrder,
  deleteOrder,
};

export default orderService;