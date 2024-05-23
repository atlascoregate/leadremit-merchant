import React, { ChangeEvent } from "react";
import { Chart as ChartJS, defaults } from "chart.js/auto";
import { Line } from "react-chartjs-2";
import Select from "./select";

defaults.maintainAspectRatio = false;
defaults.responsive = true;

defaults.plugins.title.display = true;
defaults.plugins.title.align = "start";
defaults.plugins.title.color = "black";

interface LineChartProps {
  secondOptions: any[];
  options: any[];
  selectedOption: string;
  handleChange: (event: ChangeEvent<HTMLSelectElement>) => void;
}
interface ChartProps {
  labels: string[];
  chartData: any[];
  lineChartProps: LineChartProps;
}

const LineChart = ({ labels, chartData, lineChartProps }: ChartProps) => {
  const { secondOptions, options, selectedOption, handleChange } =
    lineChartProps || {};
  return (
    <div className="bg-white pt-5 px-5 pb-10 rounded-xl h-[480px]">
      <div className="flex justify-between">
        <span className="block text-base font-semibold text-grey-300">
          Disbursements and Collections
        </span>

        <div className="flex gap-5">
          {/* <Select
            options={options}
            value={selectedOption}
            onChange={handleChange}
          /> */}

          <Select
            options={secondOptions}
            value={selectedOption}
            onChange={handleChange}
          />
        </div>
      </div>

      <Line
        data={{
          labels,
          datasets: [
            {
              label: "Disbursement",
              data: chartData.map((data: any) => data.disbursements),
              fill: false,
              borderColor: "rgba(54, 162, 235, 1)",
              backgroundColor: "rgba(54, 162, 235, 1)",
            },
            {
              label: "Collection",
              data: chartData.map((data: any) => data.collections),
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
  );
};
export default LineChart;
