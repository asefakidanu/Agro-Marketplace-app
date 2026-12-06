


import api from "../../api/api";

// Get all orders for admin
export const getAllOrders = async () => {
  const response = await api.get("/orders/admin-orders");
  return response.data.data;
};

// Get one order with its items
export const getOrderDetails = async (id) => {
  const response = await api.get(`/orders/${id}`);
  return response.data.data;
};
