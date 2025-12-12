import express from "express";
import {
  placeOrder,
  // placeOrderRazorpay,
  allOrders,
  userOrders,
  updateOrderStatus,
  trackOrderStatus,
  // placeCashFree,
  // cashfreeWebhook,
} from "../controllers/orderController.js";
import adminAuth from "../middleware/auth.js";
import authUser from "../middleware/authenticate.js";

const router = express.Router();
//admin features
router.post("/list",  allOrders);
router.post("/status", updateOrderStatus);

//payment features
router.post("/place", authUser, placeOrder);
// router.post("/create-order",authUser,placeCashFree)

// router.post("/razorpay", authUser, placeOrderRazorpay);
// router.post("/place-upi",authUser,placeUpi);
// router.post("/payment-verify",authUser,paymentVerify);
// router.post("/admin-confirm",adminAuth,adminConfirm)


//user feature
router.post("/userorders", authUser, userOrders);

router.get("/track/:orderId", trackOrderStatus);


//verify payment

export default router;
