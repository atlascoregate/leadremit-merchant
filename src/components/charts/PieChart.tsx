import React, { Fragment } from "react";
import { Pie } from "react-chartjs-2";
import Button from "../button";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Link from "next/link";

interface Props {
  settlementBalance: string;
  isLoading: boolean;
  showBalance: boolean;
}

interface chartOptions {
  responsive: boolean;
  maintainAspectRatio: boolean;
  plugins: any;
}

export const options: chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "bottom",
      display: true,
      labels: {
        usePointStyle: true,
        boxWidth: 6,
        boxHeight: 6,
      },
    },
  },
};

const labelsSettlement = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const data = {
  labels: labelsSettlement,
  datasets: [
    {
      data: [36000, 26000, 45000, 30200, 54000, 22000, 68000],
      backgroundColor: [
        "#2B8A85",
        "#F8C232",
        "#F6941C",
        "#F56422",
        "#CC4C58",
        "#5F4D98",
        "#17578D",
      ],
    },
  ],
};

const PieChart: React.FC<Props> = ({
  //   data,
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

          <div className="mt-16 flex justify-center">
            <Skeleton circle width={220} height={220} />
          </div>
        </div>
      ) : (
        <Fragment>
          <span className="block text-grey-400 text-base font-semibold">
            Settlement Balance
          </span>
          <h1 className="font-semibold mt-2 text-xl text-grey-400">
            {showBalance ? settlementBalance : "******"}
          </h1>

          <div className="h-[300px]">
            <Pie options={options} data={data} />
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

export default PieChart;
