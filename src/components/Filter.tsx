import { DateRangePicker } from "react-date-range";
import { useState } from "react";
import Button from "./button";

import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { init } from "next/dist/compiled/webpack/webpack";

const Filter = ({handleDateRange}:any) => {
  const initialRange = {
    startDate: new Date(),
    endDate: new Date(),
    key: "selection",
  };

  const [selectionRange, setSelectionRange] = useState(initialRange);

  const handleDateChange = (ranges: any) => {
    setSelectionRange(ranges.selection);
  };

  return (
    <div className="">
      <DateRangePicker
        onChange={handleDateChange}
        moveRangeOnFirstSelection={false}
        months={1}
        ranges={[selectionRange]}
        direction="horizontal"
        color="#000"
        rangeColors={["#164988"]}
      />

      <div className="flex justify-end items-center gap-5">
        <Button text="Reset" ariaLabel="Reset" small primary />
        <Button text="Filter" ariaLabel="Filter" onClick={() => handleDateRange(initialRange.startDate,initialRange.endDate)} small primary />
      </div>
    </div>
  );
};

export default Filter;
