import React from "react";
import Link from "next/link";
import Image from "next/image";

interface DashboardSideBarMobileProps {
  setter: React.Dispatch<React.SetStateAction<boolean>>;
}

const DashboardSideBarMobile: React.FC<DashboardSideBarMobileProps> = ({ setter }) => {
  return (
    <nav className="md:hidden z-20 fixed top-0 left-0 right-0 h-[60px] bg-black flex [&>*]:my-auto px-2">
    <button
      className="text-4xl flex text-white"
      onClick={() => {
        setter((oldVal) => !oldVal);
      }}
    >
      <Image
        src="/images/dashboard/menu.svg"
        alt="Image 1"
        className="box-image"
        width={1}
        height={1}
        priority
      />
    </button>
    <Link href="/" className="mx-auto text-white">
     Settings
    </Link>
    <Link className="text-3xl flex text-white" href="/login">
      <Image
        src="/images/dashboard/ellipsis.svg"
        alt="Image 1"
        className="box-image"
        width={5}
        height={5}
        priority
      />
    </Link>
  </nav>
  );
};

export default DashboardSideBarMobile;
