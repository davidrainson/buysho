import Order from "../models/orderModels.js";
import User from "../models/userModel.js";

export const getOverallDashboardStats = async (req, res) => {
  try {
    const stats = await Order.aggregate([
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          totalSales: { $sum: "$totalAmount" },
          pendingOrders: {
            $sum: {
              $cond: [{ $eq: ["$status", "Order Placed"] }, 1, 0],
            },
          },
          deliveredOrders: {
            $sum: {
              $cond: [{ $eq: ["$status", "Delivered"] }, 1, 0],
            },
          },
        },
      },
      { $project: { _id: 0 } },
    ]);

    res.json({ success: true, data: stats[0] || {} });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ------------------ TOTAL STATS ------------------

export const getDashboardStats = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const totalUsers = await User.countDocuments();

    // const totalRevenueAgg = await Order.aggregate([
    //   { $match: { paymentStatus: "paid" } },
    //   { $group: { _id: null, revenue: { $sum: "$totalAmount" } } },
    // ]);
    const totalRevenueAgg = await Order.aggregate([
      {
        $match: {
          $or: [
            { paymentMethod: "COD", status: "Delivered" },
            { paymentMethod: "Online", cashFreeStatus: "Confirmed" },
          ],
        },
      },
      {
        $group: {
          _id: null,
          revenue: { $sum: "$totalAmount" },
        },
      },
    ]);

    const totalRevenue = totalRevenueAgg[0]?.revenue || 0;
    const pendingOrders = await Order.countDocuments({
      status: "Order Placed",
    });
    const completedOrders = await Order.countDocuments({ status: "Delivered" });

    res.json({
      success: true,
      data: {
        totalOrders,
        totalUsers,
        totalRevenue,
        pendingOrders,
        completedOrders,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ------------------ SALES GRAPH (Daily) ------------------
export const getSalesGraph = async (req, res) => {
  try {
    const graphData = await Order.aggregate([
      { $match: { paymentStatus: "paid" } },
      {
        $group: {
          _id: {
            day: { $dayOfMonth: "$createdAt" },
            month: { $month: "$createdAt" },
            year: { $year: "$createdAt" },
          },
          revenue: { $sum: "$totalAmount" },
          count: { $sum: 1 },
        },
      },
      { $sort: { "_id.year": 1, "_id.month": 1, "_id.day": 1 } },
    ]);

    res.json({ success: true, data: graphData });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ------------------ TOP SELLING PRODUCTS ------------------
export const getTopProducts = async (req, res) => {
  try {
    const topProducts = await Order.aggregate([
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.productId",
          totalQty: { $sum: "$items.quantity" },
        },
      },
      { $sort: { totalQty: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "_id",
          as: "product",
        },
      },
      { $unwind: "$product" },
    ]);

    res.json({ success: true, data: topProducts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ------------------ CATEGORY WISE SALES ------------------
export const getCategoryStats = async (req, res) => {
  try {
    const categoryStats = await Order.aggregate([
      { $unwind: "$items" },
      {
        $lookup: {
          from: "products",
          localField: "items.productId",
          foreignField: "_id",
          as: "productInfo",
        },
      },
      { $unwind: "$productInfo" },
      {
        $group: {
          _id: "$productInfo.category",
          totalQty: { $sum: "$items.quantity" },
          totalRevenue: {
            $sum: { $multiply: ["$items.quantity", "$productInfo.price"] },
          },
        },
      },
      { $sort: { totalRevenue: -1 } },
    ]);

    res.json({ success: true, data: categoryStats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
