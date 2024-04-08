import React from "react";
import { Chart as ChartJS, defaults } from "chart.js/auto";
import { Line } from "react-chartjs-2";

defaults.maintainAspectRatio = false;
defaults.responsive = true;

defaults.plugins.title.display = true;
defaults.plugins.title.align = "start";
defaults.plugins.title.color = "black";

interface ChartProps {
  labels: string[];
}
const LineChart = ({ labels }: ChartProps) => {
  return (
    <div className="bg-white p-5 rounded-xl">
      <span className="block text-grey-100 text-base font-semibold">
        Disbursements and Collections
      </span>

      <div className="h-[420px]">
        <Line
          data={{
            labels,
            datasets: [
              {
                label: "Disbursement",
                data: [65, 59, 80, 34, 56, 55, 40, 12, 37, 10, 34, 56],
                fill: false,
                borderColor: "rgba(54, 162, 235, 1)",
                backgroundColor: "rgba(54, 162, 235, 1)",
              },
              {
                label: "Collection",
                data: [100, 20, 32, 93, 40, 11, 43, 21, 56, 32, 20, 81],
                fill: false,
                borderColor: "#164988",
                backgroundColor: "#164988",
              },
            ],
          }}
          options={{
            elements: {
              line: {
                tension: 0.2,
              },
            },
            scales: {
              y: {
                grid: {
                  display: true,
                },
              },
              x: {
                grid: {
                  display: false,
                },
              },
            },
          }}
        />
      </div>
    </div>
  );
};
export default LineChart;
