
import api from "../../api/api";

// Create a pending payment
export const createPayment = async (data) => {
  const response = await api.post("/payments", data);
  return response.data.data;
};

// Simulate successful payment
export const simulatePayment = async (paymentId) => {
  const response = await api.patch(
    `/payments/${paymentId}/simulate`
  );

  return response.data.data;
};

// Create and complete payment for an order
export const payForOrder = async (orderId, paymentMethod) => {
  const payment = await createPayment({
    order_id: orderId,
    payment_method: paymentMethod,
  });

  const result = await simulatePayment(payment.id);

  return result;
};

// Get payments for an order
export const getOrderPayments = async (orderId) => {
  const response = await api.get(`/payments/order/${orderId}`);
  return response.data.data;
};
