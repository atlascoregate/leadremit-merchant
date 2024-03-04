import React, { ChangeEvent, useState } from "react";
import DashboardLayout from "../../components/layout/dashboard-layout";
import DashboardNavbar from "../../components/dashboard/navbar";
import BarChart from "../../components/charts/bar-chart";
import Image from "next/image";
import Select from "@/components/select";
import Button from "@/components/button";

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
      label: "Dataset 1",
      data: labels.map(() => 500),
      backgroundColor: "#164988",
    },
    {
      label: "Dataset 2",
      data: labels.map(() => 1000),
      backgroundColor: "red",
    },
  ],
};
const dataSettlement = {
  labels,
  datasets: [
    {
      label: "Dataset 1",
      data: labels.map(() => 500),
      backgroundColor: "#164988",
    },
  ],
};

const Home: React.FC<HomeProps> = ({ title }) => {
  const [selectedOption, setSelectedOption] = useState<string>(
    options[0].value
  );

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(event.target.value);
  };
  return (
    <DashboardLayout pageTitle={title}>
      <div>
        <DashboardNavbar />
        <div className="p-2 md:px-20 md:py-6 mt-20 md:mt-2">
          <h1 className="openSansBold text-4xl">Hi Tlag Entertainment</h1>
          <p className="mt-4 openSansRegular text-md">
            Here’s how your business is performing
          </p>

          <div className="mt-5">
            <div className="bg-white rounded p-8">
              <div className="flex mb-3">
                <p className="mr-2 ralewayRegular text-xs"> My Balances</p>
                <Image
                  src="/images/dashboard/reboot.svg"
                  alt="Image 1"
                  width={15}
                  height={15}
                  priority
                />
              </div>

              <div className="flex justify-between w-64 border border-solid border-gray-300 p-3 rounded">
                <div>
                  <div className="flex">
                    <Image
                      src="/images/dashboard/purse.svg"
                      alt="Image 1"
                      width={15}
                      height={15}
                      priority
                    />
                    <h6 className="ralewayBold ml-2 text-sm">
                      Available Balance
                    </h6>
                  </div>

                  <h1 className="poppinsBold mt-2 text-2xl">₦9,846.18</h1>
                  <p className="ralewayRegular mt-2 text-xs">
                    Ledger:
                    <span className="poppinsBold text-xs">₦9,846.18</span>
                  </p>
                  <p className="mt-2 ralewayRegular text-xs">
                    Locked: <span className="poppinsBold text-xs"> ₦ </span>
                  </p>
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
            </div>
            <div className="flex w-full justify-between mt-5">
              <div className="flex  justify-between w-2/5">
                <div className="flex mr-5">
                  <div className="w-9 h-2 bg-blue-950	 mt-2 mr-2"></div>
                  <p className="openSansBold">Disbursement</p>
                </div>
                <div className="flex">
                  <div className="w-9 h-2 bg-red-700 mt-2 mr-2"></div>
                  <p className="openSansBold">Collection</p>
                </div>
              </div>
            <div className="hidden md:block">
            <div className="flex justify-between w-2/5">
                <Select
                  options={options}
                  value={selectedOption}
                  onChange={handleChange}
                />

                <Select
                  options={secondOptions}
                  value={selectedOption}
                  onChange={handleChange}
                />
              </div>
            </div>
            </div>

            <div className="w-full block md:flex justify-between h-screen mt-5">
            <div className="w-full md:w-2/5 mt-10 md:mt-0">
                <BarChart labels={labels} data={data} />
              </div>
              <div className="w-full md:w-2/5 mt-10 md:mt-0">
                <div className=" bg-white rounded p-5">
                  <h6 className="mb-4 poppinsBold">Settlement Balance</h6>
                  <h1 className="poppinsBold text-2xl">₦78,120</h1>
                  <div className="mt-5">
                    <BarChart labels={labelsSettlement} data={dataSettlement} />
                  </div>
                </div>
                <div className="flex justify-center w-full">
                  <Button
                    className="w-4/5 text-center text-white mt-5 p-3 rounded sarepayBlue"
                    text="See all settlement"
                    ariaLabel="See all settlement Button"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Home;
