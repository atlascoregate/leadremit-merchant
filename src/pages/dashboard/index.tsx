import React, { ChangeEvent, useState } from "react";
import DashboardLayout from "../../components/layout/dashboard-layout";
import DashboardNavbar from "../../components/dashboard/navbar";
import BarChart from "../../components/charts/bar-chart";
import Image from "next/image";
import Select from "@/components/select";

interface HomeProps {
  title: string;
}

const options = [
  { value: "ngn", label: "NGN" },
  { value: "usd", label: "USD" },
  { value: "cad", label: "CAD" },
];

const secondOptions = [
  { value: "7days", label: "Last 7 days" },
  { value: "10days", label: "Last 10 days" },
  { value: "15days", label: "Last 15 days" },
];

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
        <div className="px-20 py-6">
          <h1 className="openSansBold text-4xl">Hi Tlag Entertainment</h1>
          <p className="mt-4 openSansRegular text-md">
            Here’s how your business is performing
          </p>

          <div className="mt-5">
            <div className="bg-white rounded p-8">
              <div className="flex">
                <p className="mr-2 ralewayRegular text-xs"> My Balances</p>
                <Image
                  src="/images/dashboard/reboot.svg"
                  alt="Image 1"
                  width={15}
                  height={15}
                  priority
                />
              </div>

              
                <div className="flex justify-between w-2/5 border border-solid border-gray-300">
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

                    <h1 className="poppinsBold mt-2">₦9,846.18</h1>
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
                    width={15}
                    height={15}
                    priority
                  />
                  </div>
                </div>
              
            </div>
            <div className="w-full flex justify-between">
              <div className="flex">
                <p>Disbursement</p>
                <p>Disbursement</p>
              </div>
              <div className="flex">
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
            <div className="w-full flex justify-between h-screen	">
              <div className="2/4">
                <BarChart />
              </div>
              <div className="w-2/5">
                <BarChart />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Home;
