import React from "react";
import DashboardLayout from "../../components/layout/dashboard-layout";
import DashboardNavbar from "../../components/dashboard/navbar";
import BarChart from "../../components/charts/bar-chart";
import Image from "next/image";

interface HomeProps {
  title: string;
}

const Home: React.FC<HomeProps> = ({ title }) => {
  return (
    <DashboardLayout pageTitle={title}>
      <div>
        <DashboardNavbar />
        <div className="p-10">
          <h1 className="openSansBold text-2xl">Hi Tlag Entertainment</h1>
          <p className="mt-1 openSansRegular text-sm">
            Here’s how your business is performing{" "}
          </p>

          <div className="bg-white mt-5 rounded-2xl p-5">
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

            <div className="mt-5 home-border border-2 p-5">
              <div className="flex justify-between">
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
                <Image
                  src="/images/dashboard/nigeria-flag.svg"
                  alt="Image 1"
                  width={15}
                  height={15}
                  priority
                />
              </div>

              <h1 className="poppinsBold mt-2">₦9,846.18</h1>
              <p className="ralewayRegular mt-2 text-xs">
                Ledger: <span className="poppinsBold text-xs">₦9,846.18</span>
              </p>
              <p className="mt-2 ralewayRegular text-xs">
                Locked: <span className="poppinsBold text-xs"> ₦ </span>
              </p>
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
