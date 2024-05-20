import React, { ChangeEvent, useState, useEffect } from "react";
import DashboardLayout from "../../components/layout/dashboard-layout";
import BarChart from "../../components/charts/bar-chart";
import LineChart from "@/components/LineChart";
import Image from "next/image";
import { getWalletBalances, populateCharts } from "@/services/transaction";
import useAuthentication from "@/stores/useAuthentication";
import { numberWithCommas, capitalizeFirstLetter } from "@/util/utils";
import Card from "@/components/Card";
import { dashboardAnalytics } from "@/util/constants";
import NoSSR from "../../components/noSSR";

interface stateProps {
  available_balance: string;
  ledger_balance: string;
  locked_balance: string;
  settlement_balance: string;
  transactions: any[];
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

const labelsSettlement = ["Sunday", "Monday", "Tuesday"];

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

const Home = () => {
  const { user } = useAuthentication();

  const [selectedOption, setSelectedOption] = useState<string>(
    options[0].value
  );

  const [showBalance, setShowBalance] = useState<boolean>(false);
  const [state, setState] = useState<stateProps>({
    available_balance: "",
    ledger_balance: "",
    locked_balance: "",
    settlement_balance: "",
    transactions: [],
  });

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(event.target.value);
  };

  const toggleWalletBalance = () => {
    setShowBalance(!showBalance);
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    const response = await getWalletBalances();
    const transactions = await populateCharts();

    const {
      available_balance,
      ledger_balance,
      locked_balance,
      settlement_balance,
    } = response.data;
    setState((prevState) => ({
      ...prevState,
      available_balance,
      ledger_balance,
      locked_balance,
      settlement_balance,
      transactions,
    }));
  };

  const lineChartProps = {
    secondOptions,
    options,
    selectedOption,
    handleChange,
  };
  const labels = state.transactions.map((label: any) => label.month);

  return (
    <DashboardLayout pageTitle="Dashboard" icon="/images/dashboard/boxes.svg">
      <div className="">
        <div className="flex items-center">
          <h1 className="openSansBold text-2xl">
            Hi, {capitalizeFirstLetter(user?.firstname)}&nbsp;
            <span>&#128075;&#127997;</span>
          </h1>

          <span className="text-base openSansRegular pl-5">
            Here&apos;s how your business is performing
          </span>
        </div>

        <div className="mt-8">
          <div className="flex gap-5 mb-2">
            <div className="flex items-center">
              <div className="flex gap-3">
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
            </div>

            <div>
              <Image
                src={
                  showBalance
                    ? "/images/eye-close-dark.svg"
                    : "/images/eye-on-dark.svg"
                }
                onClick={toggleWalletBalance}
                className="cursor-pointer"
                alt="Eye icons"
                width={24}
                height={24}
                priority
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <Card className="bg-[url('/images/dashboard/card-background.svg')] bg-cover bg-no-repeat text-white">
              <div className="flex justify-between">
                <span className="text-sm">Available Balance</span>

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
                {showBalance ? state.available_balance : "********"}
              </h1>

              <div className="flex items-center justify-between flex-wrap mt-7">
                <p className="mt-3 text-xs">
                  Ledger:&nbsp;
                  <span className="font-semibold text-xs">
                    {showBalance ? state.ledger_balance : "********"}
                  </span>
                </p>
                <p className="mt-3 text-xs">
                  Locked:&nbsp;
                  <span className="font-semibold text-xs">
                    {showBalance ? state.locked_balance : "********"}
                  </span>
                </p>
              </div>
            </Card>

            {dashboardAnalytics.map((item: any, index: number) => (
              <Card key={index}>
                <div className="flex justify-end items-center gap-2">
                  <Image
                    src={item.icon}
                    alt="Card icons"
                    width={32}
                    height={32}
                    priority
                  />
                </div>

                <div className="flex flex-col mt-10 text-sm leading-[25px]">
                  <span>{item.name}</span>
                  <span className="font-semibold text-grey-400 text-2xl">
                    ₦ {numberWithCommas(item.total)}
                  </span>
                  <span className="text-xs">{item.percentage}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4 w-full">
          <div className="col-span-4 md:col-span-2">
            <LineChart
              labels={labels}
              chartData={state.transactions}
              lineChartProps={lineChartProps}
            />
          </div>

          <div className="col-span-4 md:col-span-1">
            <BarChart
              data={dataSettlement}
              settlementBalance={state.settlement_balance}
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Home;
