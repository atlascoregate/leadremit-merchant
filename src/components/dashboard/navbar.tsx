import React from "react";
import Image from "next/image";

const DashboardNavbar = () => {
  return (
    <div className="hidden md:block">
      <div className="flex justify-end p-8 bg-white">
        <Image
          src="/images/dashboard/avatar.svg"
          alt="Image 1"
          width={60}
          height={60}
          priority
        />
        <h6 className="openSansLight pt-3 ml-2 text-lg">Tlag Entertainment </h6>
      </div>
    </div>
  );
};

export default DashboardNavbar;
