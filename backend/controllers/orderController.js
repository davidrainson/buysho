import OrderModel from "../models/orderModels.js";
import UserModel from "../models/userModel.js";
// import crypto from "crypto";
import dotenv from "dotenv";
dotenv.config();
//global variables

const currency = "inr";
const deliveryCharges = 40;

//getway initalize

import ProductModel from "../models/productModel.js";

const placeOrder = async (req, res) => {
  try {
    const { items, totalAmount, address } = req.body;
    const { userId } = req.user;

    // Fetch product details from DB
    const productIds = items.map((i) => i._id);
    const products = await ProductModel.find({ _id: { $in: productIds } });

    // Map items to include price & image
    const normalizedItems = items.map((item) => {
      const product = products.find((p) => p._id.toString() === item._id);
      return {
        productId: product._id,
        quantity: item.quantity,
        size: item.size || null,
        productName: product.name,
        price: product.price, // store price at order time
        image: product.image?.[0] || "", // store main image
      };
    });

    const orderData = {
      userId,
      items: normalizedItems,
      address,
      totalAmount,
      paymentMethod: "COD",
      payment: false,
      date: Date.now(),
    };

    const newOrder = new OrderModel(orderData);
    await newOrder.save();

    // Clear user's cart
    await UserModel.findByIdAndUpdate(userId, { cartData: {} });

    res.json({
      success: true,
      message: "Order placed successfully",
      orderId: newOrder._id,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// import axios from "axios";

// const placeCashFree = async (req, res) => {
//   try {
//     const {
//       customerName,
//       totalAmount,
//       customerPhone,
//       customerEmail,
//       items,
//       address,
//     } = req.body;
//     const { userId } = req.user;

//     const productIds = items.map((i) => i._id);
//     const products = await ProductModel.find({ _id: { $in: productIds } });

//     const normalizedItems = items.map((item) => {
//       const product = products.find((p) => p._id.toString() === item._id);
//       return {
//         productId: product._id,
//         quantity: item.quantity,
//         size: item.size || null,
//         productName: product.name,
//         price: product.price, // store price at order time
//         image: product.image?.[0] || "", // store main image
//       };
//     });

//     const orderData = {
//       userId,
//       items: normalizedItems,
//       address,
//       totalAmount,
//       paymentMethod: "Online",
//       payment: false,
//       date: Date.now(),
//     };

//     const newOrder = new OrderModel(orderData);
//     newOrder.cashfreeOrderId = newOrder._id;
//     await newOrder.save();

//     await UserModel.findByIdAndUpdate(userId, { cartData: {} });

//     const orderPayload = {
//       userId,
//       order_amount: totalAmount,
//       order_currency: "INR",
//       items,
//       address,
//       order_id: newOrder._id,
//       customer_details: {
//         customer_id: userId,
//         customer_name: customerName,
//         customer_email: customerEmail,
//         customer_phone: customerPhone,
//       },
//       order_meta: {
//         return_url: `${process.env.CLIENT_URL}/order-success?order_id=${newOrder._id}`,
//         notify_url: `https://buysho.onrender.com/api/order/verify`,
//         payment_methods: `cc,dc,upi`,
//       },
//     };

//     const BASE_URL =
//       process.env.CASHFREE_ENV === "test"
//         ? "https://sandbox.cashfree.com/pg/orders"
//         : "https://api.cashfree.com/pg/orders";

//     const response = await axios.post(BASE_URL, orderPayload, {
//       headers: {
//         "x-client-id": process.env.CASHFREE_APP_ID,
//         "x-client-secret": process.env.CASHFREE_SECRET_KEY,
//         "x-api-version": "2022-09-01",
//         "Content-Type": "application/json",
//       },
//     });
//     // newOrder.cashfree = response.data;
//     // newOrder.cashFreeStatus =
//     //   response.data.order_status === "ACTIVE" ? "confirmed" : "cancelled";
//     // newOrder.payment = response.data.order_status === "ACTIVE" ? true : false;
//     newOrder.cashfreeOrderId = response.data.order_id;
//     await newOrder.save();

//     return res.json({
//       success: true,
//       data: response.data,
//       orderId: newOrder._id,
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, error: err });
//   }
// };

// export const cashfreeWebhook = async (req, res) => {
//   console.log("Cashfree webhook entered...");

//   try {
//     const secret = process.env.CASHFREE_SECRET_KEY;
//     const signature = req.headers["x-webhook-signature"];

//     console.log("Secret Readed...", secret);
//     console.log("Signature Readed...", signature);

//     // RAW body from buffer
//     const rawBody = req.body; // <-- buffer now
//     console.log("Is Buffer:", Buffer.isBuffer(rawBody));
//     console.log("RAW HEX:", rawBody.toString("hex"));
//     console.log("RAW LENGTH:", rawBody.length);
//     console.log("Raw Body:", rawBody.toString());

//     const computed = crypto
//       .createHmac("sha256", secret)
//       .update(rawBody)  // DO NOT stringify
//       .digest("base64");

//     console.log("Signature created...", computed);

//     if (computed !== signature) {
//       console.log("Invalid Signature");
//       return res.status(400).send("Invalid Signature");
//     }

//     const body = JSON.parse(rawBody.toString());
//     console.log("Parsed webhook data", body);

//     // Your order update logic is perfect...
//     // ...

//     return res.status(200).send("OK");
//   } catch (err) {
//     console.error("Webhook Error:", err);
//     return res.status(500).send("Server Error");
//   }
// };

// export const cashfreeWebhook = async (req, res) => {
//   console.log("Cashfree webhook entered...");

//   try {
//     const secret = process.env.CASHFREE_SECRET_KEY;
//     const signature = req.headers["x-webhook-signature"];

//     console.log("Secret Readed...", secret);
//     console.log("Signature Readed...", signature);

//     // RAW BODY needed for signature verification
//     const rawBody = req.body.toString("utf8");

//     console.log("Getting raw body", rawBody);
//     console.log("Is Buffer:", Buffer.isBuffer(req.body));

//     // Calculate signature
//     const computed = crypto
//       .createHmac("sha256", secret)
//       .update(rawBody)
//       .digest("base64");

//     console.log("Signature created...", computed);

//     if (computed !== signature) {
//       console.log("Invalid Signature");
//       return res.status(400).send("Invalid Signature");
//     }
//     console.log("Signature verified");

//     // Parse JSON after signature is verified
//     const body = JSON.parse(rawBody);
//     console.log("Body into object data", body);

//     const data = body?.data;
//     if (!data?.order?.order_id) {
//       return res.status(400).send("Invalid order id");
//     }
//     console.log("Invalid order id");

//     const orderId = data.order.order_id;
//     const paymentStatus = data.payment.payment_status;

//     const order = await OrderModel.findById(orderId);
//     if (!order) return res.status(404).send("Order not found");
//     console.log("Find a order", order);
//     // Update status
//     if (paymentStatus === "SUCCESS") {
//       order.payment = true;
//       order.cashFreeStatus = "confirmed";
//       order.status = "Order Placed";
//       order.paymentMethod = "Online";
//     } else if (paymentStatus === "FAILED") {
//       order.payment = false;
//       order.cashFreeStatus = "cancelled";
//       order.status = "Cancelled";
//     } else {
//       order.cashFreeStatus = "pending";
//     }

//     order.cashfree = body; // Save full payload
//     await order.save();
//     console.log("Order updated...", order);

//     return res.status(200).send("OK");
//   } catch (err) {
//     console.error("Webhook Error:", err);
//     return res.status(500).send("Server Error");
//   }
// };

// export const cashfreeWebhook = async (req, res) => {
//   try {
//     console.log("⚡ Webhook Received (no signature check)");

//     const data = req.body?.data;
//     const orderId = data?.order?.order_id;

//     if (!orderId) return res.status(400).send("Invalid Order ID");

//     // 1️⃣  Call Cashfree API to confirm real status
//     const verifyUrl = `https://api.cashfree.com/pg/orders/${orderId}`;

//     const cashfreeResponse = await axios.get(verifyUrl, {
//       headers: {
//         "x-client-id": process.env.CASHFREE_APP_ID,
//         "x-client-secret": process.env.CASHFREE_SECRET_KEY,
//         "x-api-version": "2022-09-01",
//       },
//     });

//     const realStatus =
//       cashfreeResponse?.data?.order_status || "NOT_VERIFIED";

//     console.log("Cashfree REAL STATUS:", realStatus);

//     // 2️⃣  Fetch order from DB
//     const order = await OrderModel.findById(orderId);
//     if (!order) return res.status(404).send("Order Not Found");

//     // 3️⃣ Update DB ONLY if real status is SUCCESS
//     if (realStatus === "PAID") {
//       order.payment = true;
//       order.status = "Order Placed";
//       order.paymentMethod = "Online";
//       order.cashFreeStatus = "confirmed";
//     } else if (realStatus === "FAILED") {
//       order.payment = false;
//       order.status = "Cancelled";
//       order.cashFreeStatus = "failed";
//     } else {
//       order.cashFreeStatus = realStatus.toLowerCase();
//     }

//     await order.save();

//     return res.status(200).send("OK");
//   } catch (err) {
//     console.log("Webhook Error:", err.response?.data || err.message);
//     return res.status(500).send("Server Error");
//   }
// };

// const placeGooglePay = async () => {
//   try {
//     const { customerName, customerPhone, amount, items } = req.body;
//     const order = await orderModel.create({
//       customerName,
//       customerPhone,
//       amount,
//       items,
//     });

//     // generate upi deep link (for QR & intent)
//     const upiId = process.env.UPI_ID;
//     const store = encodeURIComponent(process.env.STORE_NAME || "Store");
//     const tr = `ORDER_${order._id}`; // transaction/order reference

//     const upiDeepLink = `upi://pay?pa=${upiId}&pn=${store}&tr=${tr}&am=${order.amount}&cu=INR`;

//     // Intent link for Android apps like GPay
//     // const intentLink = `intent://upi/pay?pa=${upiId}&pn=${store}&tr=${tr}&am=${order.amount}&cu=INR#Intent;scheme=upi;package=com.google.android.apps.nbu.paisa.user;end;`;
//     // const intentLink = `upi://pay?pa=${upiId}&pn=${store}&tr=${tr}&am=${order.amount}&cu=INR`;
//     const intent = `upi://pay?pa=${upiId}&pn=${store}&tr=${tr}&am=${order.amount}&cu=INR`;

//     res.status(201).json({ order, upiDeepLink, intent });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// router.post("/result", async (req, res) => {
//   try {
//     // Expect { orderId, status, txnId, raw }
//     const { orderId, status, txnId, raw } = req.body;
//     const order = await OrderModel.findById(orderId);
//     if (!order) return res.status(404).json({ error: "order not found" });

//     // Basic trust-on-client approach: if status === 'SUCCESS' mark paid.
//     // Better: verify with bank / NPCI if available.
//     if (status === "SUCCESS") {
//       order.status = "Paid";
//       order.txnId = txnId;
//       order.rawResult = raw || {};
//       await order.save();
//       return res.json({ ok: true, order });
//     }

//     order.status = "Failed";
//     order.rawResult = raw || {};
//     await order.save();
//     res.json({ ok: false, order });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });




const allOrders = async (req, res) => {
  try {
    const orders = await OrderModel.find({});
    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//user order data for frontend

const userOrders = async (req, res) => {
  try {
    const { userId } = req.user;

    const orders = await OrderModel.find({ userId });
    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//update order status from admin panel

const updateOrderStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;
    if (status === "Delivered") {
      await OrderModel.findByIdAndUpdate(orderId, {
        status,
        paymentStatus: "paid",
        payment: true,
      });
    } else {
      await OrderModel.findByIdAndUpdate(orderId, {
        status,
        paymentStatus: "pending",
        payment: false,
      });
    }
    res.json({ success: true, message: "Status updated" });
  } catch (error) {}
};

const trackOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await OrderModel.findById(orderId);

    if (!order) {
      return res.json({
        success: false,
        message: "Order not found",
      });
    }

    return res.json({
      success: true,
      order,
    });
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: "Server error" });
  }
};

export {
  placeOrder,
  allOrders,
  userOrders,
  updateOrderStatus,
  trackOrderStatus,
  // placeGooglePay
};
