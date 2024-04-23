import React, { ChangeEvent, useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/dashboard-layout";
import DashboardNavbar from "../../components/dashboard/navbar";
import BarChart from "../../components/charts/bar-chart";
import LineChart from "@/components/LineChart";
import Image from "next/image";
import Select from "@/components/select";
import Button from "@/components/button";
import useAuthentication from "@/stores/useAuthentication";


interface HomeProps {
  title: string;
}

const options = [
  { value: "ngn", label: "NGN" },
  { value: "usd", label: "USD" },
  { value: "cad", label: "CAD" },
];

const secondOptions = [
  { value: "7days", label: "Last 7 Days" },
  { value: "10days", label: "Last 10 Days" },
  { value: "15days", label: "Last 15 Days" },
];

const labels = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const labelsSettlement = ["Sunday", "Monday", "Tuesday"];

const data = {
  labels,
  datasets: [
    {
      label: "Disbursement",
      data: labels.map(() => 500),
      backgroundColor: "rgba(54, 162, 235, 0.2)",
      borderColor: "#164988",
      borderWidth: 1,
    },
    {
      label: "Collection",
      data: [1000, 340, 709, 900, 450, 240, 302, 553, 613, 309, 234, 440],
      backgroundColor: "#164988",
    },
  ],
};

const dataSettlement = {
  labels: labelsSettlement,
  datasets: [
    {
      label: "Dataset 1",
      data: [1000, 340, 709, 900],
      backgroundColor: "#164988",
      borderRadius: 20,
    },
  ],
};

const Home: React.FC<HomeProps> = () => {
   useAuthentication();

  const [selectedOption, setSelectedOption] = useState<string>(
    options[0].value
  );

  const [showBalance, setShowBalance] = useState<boolean>(false);

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(event.target.value);
  };

  const toggleWalletBalance = () => {
    setShowBalance(!showBalance);
  };

 

  return (
    <DashboardLayout pageTitle="Dashboard" icon="/images/dashboard/home.svg">
      <div>
        <div className="">
          <h1 className="openSansBold text-2xl">
            Hi, Tlag Entertainment
            <span>&#128075;&#127997;</span>
          </h1>

          <p className="mt-4 openSansRegular text-sm">
            Here’s how your business is performing
          </p>

          <div className="mt-8">
            <div className="flex justify-between md:w-[375px] mb-2">
              <div className="flex items-center gap-3">
                <span>My Balances</span>
                <Image
                  src="/images/dashboard/reboot.svg"
                  className="cursor-pointer"
                  alt="Image 1"
                  width={15}
                  height={15}
                  priority
                />
              </div>

              <Image
                src={
                  showBalance
                    ? "/images/eye-close-dark.svg"
                    : "/images/eye-on-dark.svg"
                }
                onClick={toggleWalletBalance}
                className="cursor-pointer"
                alt="Image 1"
                width={24}
                height={24}
                priority
              />
            </div>

            <div className="bg-white md:w-[375px] p-5 rounded-xl shadow-sm cursor-pointer">
              <div className="flex justify-between">
                <div className="flex items-center gap-2">
                  <Image
                    src="/images/dashboard/purse.svg"
                    alt="Image 1"
                    width={15}
                    height={15}
                    priority
                  />
                  <span className="text-sm">Available Balance</span>
                </div>

                <div>
                  <Image
                    src="/images/dashboard/nigeria-flag.svg"
                    alt="Image 1"
                    width={30}
                    height={30}
                    priority
                  />
                </div>
              </div>
              <h1 className="font-semibold mt-2 text-2xl">
              ₦&nbsp;{showBalance ? "9,846.18" : "********"}
              </h1>

              <div className="flex items-center justify-between mt-5">
                <p className="mt-3 text-xs">
                  Ledger:&nbsp;
                  <span className="font-semibold text-xs">
                    ₦&nbsp;{showBalance ? "9,846.18" : "********"}
                  </span>
                </p>
                <p className="mt-3 text-xs">
                  Locked:&nbsp;
                  <span className="font-semibold text-xs">
                    ₦&nbsp;{showBalance ? "2,033.32" : "********"}
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-4 gap-5 w-full">
            <div className="col-span-4 md:col-span-3">
              {/* <BarChart data={data} /> */}
              <LineChart labels={labels} />
            </div>

            <div className="col-span-4 md:col-span-1">
              <BarChart data={dataSettlement} />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Home;
