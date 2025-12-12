import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import axios from "axios";
import { backendUrl } from "../App";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import { ArrowLeft, HomeIcon } from "lucide-react";
const Orders = () => {
  const navigate = useNavigate();
  const { token, currency } = useContext(ShopContext);

  const [orderData, setOrderData] = useState([]);

  const loadOrderData = async () => {

    try {
      if (!token) {
        return null;
      }

      const res = await axios.post(
        backendUrl + "/api/order/userorders",
        {},
        { headers: { token } }
      );
      if (res.data.success) {
        let allOrdersItem = [];
        res.data.orders.map((order) => {
          order.items.map((item) => {
            item["status"] = order.status;
            item["payment"] = order.payment;
            item["paymentMethod"] = order.paymentMethod;
            item["date"] = order.date;
            item.orderId = order._id;
            allOrdersItem.push(item);
          });
        });
        setOrderData(allOrdersItem.reverse());

      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    loadOrderData();
  }, [token]);

  return (
    <div>
      <div className="border-t pt-16">
        <div className="flex gap-2 items-center text-pink-500 mb-6 cursor-pointer w-fit" onClick={() => { navigate("/") }}>
          <HomeIcon className="w-5 h-5" />
          <h1 className="text-sm sm:text-lg ">Home</h1>
        </div>
        <div className="text-2xl">
          <Title text1={"MY"} text2={"ORDERS"} />
        </div>

        <div>
          {
            orderData && orderData.length > 0 ? (
              orderData.map((item, index) => (
                <div
                  key={index}
                  className="py-4 border-t border-b border-gray-100 text-gary-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                >
                  <div className="flex items-start gap-6 text-sm">
                    <img src={item.image} className="w-16 sm:w-20" />
                    <div>
                      <p className="sm:text-base font-medium">{item.name}</p>
                      <div className="flex items-center gap-3 mt-1 text-base text-gray-700">
                        <p>
                          {currency} {item.price}
                        </p>
                        <p>Quantity: {item.quantity}</p>
                        <p>Size:{item.size}</p>
                      </div>
                      <p className="mt-1">
                        Date:{" "}
                        <span className="text-gray-400">
                          {new Date(item.date).toDateString()}
                        </span>{" "}
                      </p>
                      <p className="mt-1">
                        Payment:{" "}
                        <span className="text-gray-400">
                          {item.paymentMethod}
                        </span>{" "}
                      </p>
                    </div>
                  </div>
                  <div className="md:w-1/2 flex justify-between">
                    <div className="flex items-center gap-2">
                      <p className="min-w-2 h-2 rounded-full bg-green-500"></p>
                      <p className="text-sm md:text-base">{item.status}</p>
                    </div>
                    <button
                      onClick={() => {
                        navigate(`/track-order/${item.orderId}`)
                      }}
                      className="border border-gray-100 px-4 py-2 text-sm font-medium cursor-pointer"
                    >
                      Track Order
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col w-full items-center gap-10">
                <h1>Your Orders Is Empty !!</h1>
                <Link to="/collection">
                  <button className="flex items-center gap-2 bg-black text-white px-3 py-2">
                    <ArrowLeft className="w-5 h-5" />
                    <p>Continue to Shopping</p>
                  </button>
                </Link>
              </div>
            )
          }
        </div>
      </div>
    </div>
  );
};

export default Orders;
