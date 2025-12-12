import React, { useEffect, useState } from "react";
import { TrendingUp, CreditCard, Users } from "lucide-react";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Line } from "react-chartjs-2";
import { backendUrl } from "../App";
import KpiCard from "../components/KpiCard";
import { Audio } from "react-loader-spinner";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Analytics = () => {
  const [stats, setStats] = useState(null);
  const [salesGraph, setSalesGraph] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [categoryData, setCategoryData] = useState([]);

  const backendUrl1 = `${backendUrl}/api/analytics`;

  useEffect(() => {
    const fetchData = async () => {

      const dash = await axios.get(`${backendUrl1}/dashboard`);
      const graph = await axios.get(`${backendUrl1}/sales-graph`);
      const top = await axios.get(`${backendUrl1}/top-products`);
      const cat = await axios.get(`${backendUrl1}/category`);

      setStats(dash.data.data);
      setSalesGraph(graph.data.data);
      setTopProducts(top.data.data);
      setCategoryData(cat.data.data);

    };
    fetchData();
  }, []);

  if (!stats)
    return (
      <div className="flex items-center justify-center">
        <Audio color="pink" ariaLabel="Loading" />
      </div>
    );

  // Prepare chart data for react-chartjs-2
  const salesData = {
    labels: salesGraph.map((item) => item._id.day),
    datasets: [
      {
        label: "Revenue",
        data: salesGraph.map((item) => item.revenue),
        borderColor: "#8884d8",
        backgroundColor: "rgba(136, 132, 216, 0.2)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const topProductsData = {
    labels: topProducts.map((item) => item.product.name),
    datasets: [
      {
        label: "Total Sold",
        data: topProducts.map((item) => item.totalQty),
        backgroundColor: "#82ca9d",
      },
    ],
  };

  const categoryDataChart = {
    labels: categoryData.map((item) => item._id),
    datasets: [
      {
        label: "Revenue",
        data: categoryData.map((item) => item.totalRevenue),
        backgroundColor: "#ffc658",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: false },
    },
  };

  return (
    <div>
      <div className="p-6 grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        <KpiCard
          title="Total Orders"
          value={`${stats.totalOrders}`}
          Icon={TrendingUp}
          bgClass="bg-indigo-800"
        />
        <KpiCard
          title="Total Users"
          value={stats.totalUsers}
          Icon={Users}
          bgClass="bg-sky-500"
        />
        <KpiCard
          title="Revenue"
          value={stats.totalRevenue}
          Icon={CreditCard}
          bgClass="bg-green-500"
        />
        {/* Daily Sales Line Chart */}
        <div className="col-span-1 md:col-span-2 xl:col-span-3 p-6 bg-white rounded-2xl shadow-lg">
          <h2 className="text-xl font-bold mb-4">Daily Sales Graph</h2>
          <Line data={salesData} options={options} height={100} />
        </div>

        {/* Top Selling Products Bar Chart */}
        <div className="col-span-1 md:col-span-2 xl:col-span-3 p-6 bg-white rounded-2xl shadow-lg">
          <h2 className="text-xl font-bold mb-4">Top Selling Products</h2>
          <Bar data={topProductsData} options={options} height={100} />
        </div>

        {/* Category Revenue Bar Chart */}
        <div className="col-span-1 md:col-span-2 xl:col-span-3 p-6 bg-white rounded-2xl shadow-lg">
          <h2 className="text-xl font-bold mb-4">Category Revenue</h2>
          <Bar data={categoryDataChart} options={options} height={100} />
        </div>
      </div>
    </div>
  );
};

export default Analytics;
