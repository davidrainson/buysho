import express from "express";
import {
  getDashboardStats,
  getSalesGraph,
  getTopProducts,
  getCategoryStats,
  getOverallDashboardStats,
} from "../controllers/analyticsController.js";

const router = express.Router();

router.get("/overall-stats", getOverallDashboardStats);
router.get("/dashboard", getDashboardStats);
router.get("/sales-graph", getSalesGraph);
router.get("/top-products", getTopProducts);
router.get("/category", getCategoryStats);

export default router;
