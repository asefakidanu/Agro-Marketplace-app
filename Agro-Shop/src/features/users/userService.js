


import api from "../../api/api";

// Get all users
export const getAllUsers = async (page = 1, limit = 10) => {
  const response = await api.get("/users", {
    params: { page, limit },
  });

  return response.data;
};

// Activate or deactivate user
export const changeUserStatus = async (id, is_active) => {
  const response = await api.patch(`/users/${id}/status`, {
    is_active,
  });

  return response.data.data;
};
