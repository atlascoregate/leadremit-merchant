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
import Button from "../button";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface Props {
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor: string;
    }[];
  };
  settlementBalance: string;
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

const BarChart: React.FC<Props> = ({ data, settlementBalance }) => {
  return (
    <div className="bg-white p-5 rounded-xl h-[480px]">
      <span className="block text-grey-300 text-base font-semibold">
        Settlement Balance
      </span>
      <h1 className="font-semibold mt-2 text-2xl text-grey-400">
        {settlementBalance}
      </h1>

      <div className="h-[300px]">
        <Bar options={options} data={data} />
      </div>

      <Button
        text="See all settlements"
        ariaLabel="Settlements button"
        className="mx-auto my-[25px]"
        medium
        plain
      />
    </div>
  );
};

export default BarChart;
