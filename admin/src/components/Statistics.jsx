import { Bar, Line } from "react-chartjs-2";
import { Chart as ChartJS } from "chart.js/auto";

const Statistics = ({
  totalSales,
  totalOrders,
  pendingOrders,
  DeliveredOrder,
}) => {
  const labels = [
    "Total Sales",
    "Total Orders",
    "Pending Orders",
    "Delivered Orders",
  ];

  return (
    <div style={{ width: "100%" }}>
      <Bar
        data={{
          labels,
          datasets: [
            {
              label: "Statistics",
              data: [totalSales, totalOrders, pendingOrders, DeliveredOrder],
              backgroundColor: ["#3498db", "#e74c3c", "#f39c12", "#2ecc71"],
            },
          ],
        }}
        options={{
          responsive: true,
          spanGaps: true,
          plugins: {
            legend: { position: "top" },
          },
        }}
      />
    </div>
  );
};

export default Statistics;
