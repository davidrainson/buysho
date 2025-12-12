import { TrendingUp, ShoppingCart, Clock, CheckCircle } from "lucide-react";
import KpiCard from "../components/KpiCard";
import { backendUrl } from "../App";
import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import Statistics from "../components/Statistics.jsx";
import { toast } from "react-hot-toast";

const Dashboard = ({ token }) => {
  const [orders, setOrders] = useState([]);
  const [analyticsData, setAnalyticsData] = useState([]);

  const fetchAllOrders = async () => {
    if (!token) {
      return null;
    }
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
      console.log(error);
      toast.error(error.message);
    }
  };

  const fetchDashBoardValues = async () => {
    if (!token) {
      return null;
    }
    try {
      const res = await axios.get(backendUrl + "/api/analytics/overall-stats");
      if (res.data.success) {
        setAnalyticsData(res.data.data);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };
  useEffect(() => {
    fetchAllOrders();
    fetchDashBoardValues();
  }, [token]);
  return (
    <div>
      <h1 className="mb-8 text-sm sm:text-lg lg:text-xl text-black font-medium">
        Dashboard
      </h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
        <KpiCard
          title="Total Sales"
          value={`₹ ${analyticsData.totalSales ? analyticsData.totalSales : 0}`}
          Icon={TrendingUp}
          bgClass="bg-indigo-800"
        />
        <KpiCard
          title="Total Orders"
          value={analyticsData.totalOrders}
          Icon={ShoppingCart}
          bgClass="bg-sky-500"
        />
        <KpiCard
          title="Pending Orders"
          value={analyticsData.pendingOrders}
          Icon={Clock}
          bgClass="bg-amber-300"
        />
        <KpiCard
          title="Delivered Orders"
          value={analyticsData.deliveredOrders}
          Icon={CheckCircle}
          bgClass="bg-green-500"
        />
      </div>

      <div className="my-8 border border-gray-300 p-2 sm:p-5 rounded">
        <div className="flex w-full justify-between items-center ">
          <h1 className="text-sm sm:text-lg text-black font-medium">
            Revenue Analytics
          </h1>
        </div>
      </div>
      <div className="border border-gray-300 p-2 sm:p-5 rounded">
        <div className="flex flex-col gap-1">
          <h1 className="text-sm sm:text-2xl text-black font-medium">Income</h1>
        </div>
        <Statistics
          totalSales={analyticsData.totalSales}
          totalOrders={analyticsData.totalOrders}
          pendingOrders={analyticsData.pendingOrders}
          DeliveredOrder={analyticsData.deliveredOrders}
        />
      </div>
    </div>
  );
};

export default Dashboard;
