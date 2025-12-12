import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import mongoDB from "./DB/MongoDB.js";
import authRoutes from "./routes/authRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import AnalyticsRoutes from "./routes/analytics.js";
import connectCloudinary from "./config/cloudinary.js";
// import bodyParser from "body-parser";
import ErrorHandler from "./middleware/error.js";
// import { cashfreeWebhook } from "./controllers/orderController.js";

export const clientUrl = process.env.CLIENT_URL;

dotenv.config();
const app = express();

// import crypto from "crypto";

// const cashfreeWebhook = async (req, res) => {
//   try {
//     const secretKey = process.env.CASHFREE_SECRET_KEY;
//     const signature = req.headers["x-webhook-signature"];

//     // VERY IMPORTANT: RAW BODY EXACT string
//     const rawBody = req.body.toString("utf8");

//     console.log("RAW BODY: ", rawBody);
//     console.log("SIGNATURE FROM CASHFREE:", signature);

//     // Compute HMAC
//     const computed = crypto
//       .createHmac("sha256", secretKey)
//       .update(rawBody)
//       .digest("base64");

//     console.log("COMPUTED SIGNATURE:", computed);

//     // Compare
//     if (computed !== signature) {
//       console.log("❌ INVALID SIGNATURE");
//       return res.status(400).send("Invalid Signature");
//     }

//     console.log("✅ SIGNATURE VERIFIED SUCCESSFULLY");

//     const data = JSON.parse(rawBody);

//     // Your DB update here
//     // await Order.findOneAndUpdate(...)

//     res.status(200).send("OK");
//   } catch (err) {
//     console.error("WEBHOOK ERROR:", err);
//     res.status(500).send("Server Error");
//   }
// };

// app.post("/api/order/verify", express.raw({ type: "*/*" }), cashfreeWebhook);

app.get("/", (req, res) => {
  res.send("APi Working");
});
//middleware

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors());

//auth routes
app.use("/api/auth", authRoutes);
app.use("/api/product", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/analytics", AnalyticsRoutes);

app.use(ErrorHandler);
//port number
const PORT = process.env.PORT || 8000;

//cloudinary connect
connectCloudinary();

process.on("uncaughtException", (err) => {
  console.log(`Error:${err.message}`);
  console.log("Server Shutting down, Due to the Uncaught Exception");
  process.exit(1);
});

//server
const server = app.listen(PORT, () => {
  mongoDB();
  console.log(`Server listening on ${PORT}`);
});

process.on("unhandledRejection", (err) => {
  console.log(`Error:${err.message}`);
  console.log("Server Shutting down, Due to the Unhandled Rejection");
  server.close(() => {
    process.exit(1);
  });
});
