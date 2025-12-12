import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ProductModel",
    required: true,
  },
  quantity: { type: Number, required: true },
  size: { type: String },
  productName: { type: String },
  price: { type: Number, required: true },
  image: { type: Array },
});

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserModel",
      required: true,
    },
    items: { type: [orderItemSchema], required: true },
    totalAmount: { type: Number, required: true },
    address: { type: Object, required: true },
    status: { type: String, required: true, default: "Order Placed" },
    cashFreeStatus: {
      type: String,
      enum: ["pending", "waiting_payment", "confirmed", "cancelled"],
      default: "pending",
    },
    cashfree: { type: Object },
    cashfreeOrderId: {
      type: String,
      default: null,
    },
    paymentMethod: { type: String, required: true },
    payment: { type: Boolean, required: true, default: false },
    date: { type: Number, required: true, default: Date.now() },
    paymentStatus: { type: String, default: "pending" },
    attempts: {
      count: { type: Number, default: 0 },
      lastAttempt: { type: Date, default: null },
      lockedUntil: { type: Date, default: null },
    },
  },
  { timestamps: true }
);

const OrderModel =
  mongoose.models.Order || mongoose.model("Order", orderSchema);

export default OrderModel;

// models/Order.js
// import mongoose from "mongoose";

// const ItemSchema = new mongoose.Schema({
//   productId: mongoose.Schema.Types.ObjectId,
//   productName: String,
//   price: Number,
//   quantity: Number,
//   size: String,
//   image: String,
// });

// const OrderSchema = new mongoose.Schema({
//   userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
//   items: [ItemSchema],
//   address: Object,
//   totalAmount: Number,
//   paymentMethod: String,
//   payment: { type: Boolean, default: false },
//   date: { type: Date, default: Date.now },
//   cashfree: Object,
//   cashfreeOrderId: String, // ID returned from Cashfree (order_id)
//   cashFreeStatus: String, // latest status from Cashfree
//   status: { type: String, default: "Pending" }, // eg. "Order Placed", "Payment Failed"
// },{timestamps:true});

// export default mongoose.model("Order", OrderSchema);
