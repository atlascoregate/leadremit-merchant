import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface Props {
  // labels: string[];
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor: string;
    }[];
  };
}

export const options = {
  responsive: true,
  maintainAspectRatio: false,
  barThickness: 30,
  scales: {
    y: {
      beginAtZero: true,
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
  plugins: {
    legend: {
      position: "top" as const,
    },
  },
};

const BarChart: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-white p-5 rounded-xl">
      <span className="block text-grey-100 text-base font-semibold">
        Settlement Balance
      </span>
      <h1 className="font-semibold mt-2 text-2xl">₦ 78,120.00</h1>

      <div className="h-[380px]">
        <Bar options={options} data={data} />
      </div>
    </div>
  );
};

export default BarChart;
