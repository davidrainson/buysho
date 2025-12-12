
import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import { backendUrl, currency } from "../App";
import { toast } from "react-hot-toast";

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAllOrders = async () => {

    if (!token) return;

    try {
      const res = await axios.post(
        backendUrl + "/api/order/list",
        {},
        { headers: { token } }
      );


      if (res.data.success) {
        setOrders(res.data.orders);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const statusHandler = async (e, orderId) => {
    try {
      const res = await axios.post(
        backendUrl + "/api/order/status",
        { orderId, status: e.target.value },
        { headers: { token } }
      );
      if (res.data.success) fetchAllOrders();
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  console.log(orders);

  function timeAgo(date) {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);

    const intervals = {
      year: 31536000,
      month: 2592000,
      week: 604800,
      day: 86400,
      hour: 3600,
      minute: 60,
    };

    for (let i in intervals) {
      const interval = Math.floor(seconds / intervals[i]);
      if (interval >= 1) return `${interval} ${i}${interval > 1 ? 's' : ''} ago`;
    }

    return "Just now";
  }

  function getColorClass(date) {
    const diffMin = (new Date() - new Date(date)) / 60000;

    if (diffMin < 10) return "text-green-500";
    if (diffMin < 60) return "text-yellow-500";
    if (diffMin < 1440) return "text-orange-500";
    return "text-red-500";
  }



  return (

    <div>
      <h1 className="flex gap-1">Total Orders : <p className="text-green-400">{orders.length}</p>
      </h1>
      <h3>Order Page</h3>

      <div>
        {orders?.length > 0 ? (
          orders.map((order, index) => (
            <div
              className="grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-3 items-start border border-gray-300 p-5 my-3 md:my-4 text-xs sm:text-sm text-gray-700"
              key={index}
            >
              <img className="w-12" src="https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/parcel_icon.svg" />

              <div>
                {/* ORDER ITEMS */}
                <div>
                  {order?.items?.map((item, i) => (
                    <div key={i}>
                      <p>
                        Name:{" "}
                        <span className="text-red-500 font-medium">
                          {item?.productName || "N/A"}
                        </span>
                      </p>
                      <p>
                        Qty:{" "}
                        <span className="text-red-500 font-medium">
                          {item?.quantity}
                        </span>
                      </p>

                      {item?.size && item.size !== "default" && (
                        <p>
                          Size:{" "}
                          <span className="text-red-500 font-medium">
                            {item.size}
                          </span>
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* ADDRESS */}
                <p className="mt-3 mb-2 font-medium">
                  {order?.address?.firstName || "No Name"}{" "}
                  {order?.address?.lastName || ""}
                </p>

                <div>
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

                <p>{order?.address?.phone || ""}</p>
              </div>

              <div>
                <p>Items : {order?.items?.length}</p>
                <p className="mt-3">Method : {order?.paymentMethod}</p>

                <p>
                  Payment :{" "}
                  {
                    order?.paymentMethod === "Online" ? <span className="text-green-500 font-medium uppercase">PAID</span>
                      : <span
                        className={`${order?.paymentStatus === "paid"
                          ? "text-green-500 font-medium uppercase"
                          : "text-red-500 font-medium uppercase"
                          }`}
                      >
                        {order?.paymentStatus || "pending"}
                      </span>
                  }
                </p>

                <p>Date : {new Date(order?.date).toDateString()}</p>
                <p className={`text-md ${getColorClass(order.date)}`}>
                  Placed At:{new Date(order.date).toLocaleString()}
                  <p className="">({timeAgo(order.date)})</p>
                </p>
                <p className={`text-md ${getColorClass(order.updatedAt)}`}>
                  Updated At:{new Date(order.updatedAt).toLocaleString()}
                  <p className="">({timeAgo(order.updatedAt)})</p>
                </p>

              </div>

              <p className="text-sm font-bold">
                {currency} {order?.totalAmount}
              </p>

              <select
                onChange={(e) => statusHandler(e, order?._id)}
                value={order?.status}
                className="p-2 font-semibold"
              >
                <option value="Order Placed">Order Placed</option>
                <option value="Packing">Packing</option>
                <option value="Shipped">Shipped</option>
                <option value="Out For Delivery">Out For Delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          ))
        ) : (
          <div className="flex items-center justify-center mt-8">
            <h1>No Orders Available</h1>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;

