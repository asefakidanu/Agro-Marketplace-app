


import api from "../../api/api";

// Get all products
export const getAllProducts = async () => {
  const response = await api.get("/products");
  return response.data.data;
};

// Change product status
export const changeProductStatus = async (id, status) => {
  const response = await api.patch(`/products/admin/${id}/status`, {
    status,
  });

  return response.data.data;
};

// Delete product
export const deleteProduct = async (id) => {
  const response = await api.delete(`/products/admin/${id}`);
  return response.data;
};
