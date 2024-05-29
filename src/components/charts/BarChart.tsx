import React, { Fragment } from "react";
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
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Link from "next/link";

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
  isLoading: boolean;
  showBalance: boolean;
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
      display: true,
      labels: {
        usePointStyle: true,
        boxWidth: 6,
        boxHeight: 6,
      },
    },
  },
};

const BarChart: React.FC<Props> = ({
  data,
  settlementBalance,
  isLoading,
  showBalance,
}) => {
  return (
    <div className="bg-white p-5 rounded-xl h-[480px]">
      {isLoading ? (
        <div className="">
          <Skeleton className="h-2.5" width={200} />
          <Skeleton className="h-2.5" width={100} />

          <div className="mt-16">
            {Array.from({ length: 7 }).map((_, index) => (
              <Skeleton key={index} className="h-2.5 mb-5" />
            ))}
          </div>
        </div>
      ) : (
        <Fragment>
          <span className="block text-grey-300 text-base font-semibold">
            Settlement Balance
          </span>
          <h1 className="font-semibold mt-2 text-xl text-grey-400">
            {showBalance ? settlementBalance : "******"}
          </h1>

          <div className="h-[300px]">
            <Bar options={options} data={data} />
          </div>

          <Link href="/dashboard/your-business/settlement-history">
            <Button
              text="See all settlements"
              ariaLabel="Settlements button"
              className="mx-auto my-[25px]"
              medium
              plain
            />
          </Link>
        </Fragment>
      )}
    </div>
  );
};

export default BarChart;
