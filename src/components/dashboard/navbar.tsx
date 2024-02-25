import React from "react";
import Image from "next/image";

const DashboardNavbar = () => {
  return (
    <div className="flex justify-end p-8 bg-white">
      <Image
        src="/images/dashboard/avatar.svg"
        alt="Image 1"
        width={40}
        height={40}
        priority
      />
      <h6 className="openSansRegular pt-3 ml-2 text-xs">Tlag Entertainment </h6>
    </div>
  );
};

export default DashboardNavbar;
