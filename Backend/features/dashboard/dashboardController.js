


import * as DashboardService from "./dashboardService.js";

// Get dashboard
export const getDashboard = async (req, res, next) => {
  try {
    const dashboard = await DashboardService.getDashboard(req.user);

    res.status(200).json({
      success: true,
      data: dashboard,
    });
  } catch (error) {
    next(error);
  }
};
