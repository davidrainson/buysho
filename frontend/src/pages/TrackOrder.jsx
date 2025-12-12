import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { backendUrl } from "../App";
import { MapPin } from "lucide-react";

const steps = [
  "Order Placed",
  "Packing",
  "Shipped",
  "Out For Delivery",
  "Delivered",
];

const TrackOrder = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  const loadTrackData = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/order/track/${id}`);
      if (res.data.success) {
        setOrder(res.data.order);
      }
    } catch (err) {
      console.log(err);
    }
  };

  console.log(order);

  useEffect(() => {
    loadTrackData();
  }, []);

  if (!order) return <p className="p-5 text-lg">Loading...</p>;

  const currentStep = steps.indexOf(order.status);

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Track Order</h1>

      <div className="space-y-8">
        {steps.map((step, index) => {
          const isCompleted = index <= currentStep;

          return (
            <div key={index} className="flex items-center gap-4">
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center
                ${isCompleted ? "bg-green-500 border-green-500 text-white" : "bg-gray-100 border-gray-300"}
                `}
              >
                {isCompleted ? "✓" : ""}
              </div>

              <p className={`text-lg ${isCompleted ? "text-green-600" : "text-gray-500"}`}>
                {step}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 p-4  shadow rounded bg-amber-100">
        <p className="text-gray-700">
          <b>Order ID:</b> {order._id}
        </p>
        <p className="text-gray-700">
          <b>Date:</b> {new Date(order.date).toDateString()}
        </p>
        <p className="text-gray-700">
          <b>Payment:</b> {order.paymentMethod}
        </p>
      </div>

      <div className="bg-emerald-200 shadow rounded w-full h-full p-5 my-5">
        <div className="flex gap-2 items-center">
          <MapPin className="w-5 h-5 text-blue-500" />
          <p>Delivery Address</p>
        </div>
        <div className="mt-4 ml-6">
          <h1 className="flex gap-2 text-sm sm:text-md"><p>{order.address?.firstName}</p> <p>{order.address?.lastName}</p></h1>
          <div className="inline-block my-2 text-sm sm:text-md">
            <p>{order?.address?.street || ""}</p>
            <p>{order?.address?.area || ""}</p>
            <p>
              {(order?.address?.city || "") +
                ", " +
                (order?.address?.state || "") +
                ", " +
                (order?.address?.country || "") +
                ", " +
                (order?.address?.pin_code || "")}
            </p>
          </div>
          <p className="text-sm sm:text-md">{order?.address?.phone || ""}</p>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;
