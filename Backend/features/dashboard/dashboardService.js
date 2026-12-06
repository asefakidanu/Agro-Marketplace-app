


import * as DashboardModel from "./dashboardModel.js";

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// Get dashboard based on user role
export const getDashboard = async (user) => {
  if (user.role === "admin") {
    return await DashboardModel.getAdminDashboard();
  }

  if (user.role === "farmer") {
    return await DashboardModel.getFarmerDashboard(user.id);
  }

  if (user.role === "buyer") {
    return await DashboardModel.getBuyerDashboard(user.id);
  }

  throw createError("Invalid user role", 403);
};
