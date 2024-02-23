import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

import Image from "next/image";

interface DashboardSidebarProps {
  show: boolean;
  setter: React.Dispatch<React.SetStateAction<boolean>>;
}

const DashboardSidebar: React.FC<DashboardSidebarProps> = ({
  show,
  setter,
}) => {
  const backgroundImageUrl: string = "/images/background.png";
  const styles: React.CSSProperties = {
    backgroundImage: `url(${backgroundImageUrl})`,
    backgroundSize: "cover",
    height: "100vh",
  };
  const router = useRouter();

  interface MenuItemProps {
    icon: JSX.Element;
    name: string;
    route: string;
  }
  const MenuItem: React.FC<MenuItemProps> = ({ icon, name, route }) => {
    return (
      <Link
        href={route}
        onClick={() => {
          setter((oldVal) => !oldVal);
        }}
        className="flex"
      >
        <div>{icon}</div>
        <div>{name}</div>
      </Link>
    );
  };

  const ModalOverlay = () => (
    <div
      className="flex md:hidden fixed top-0 right-0 bottom-0 left-0 bg-black/50 z-30"
      onClick={() => {
        setter((oldVal) => !oldVal);
      }}
    />
  );

  const renderBusinessSidebar = () => {
    if (router.pathname === "/dashboard/business") {
      return (
        <>
          <h2 className="text-white">KYC</h2>
          <h2 className="text-white">Yes</h2>
        </>
      );
    } else {
      return (
        <>
          <MenuItem
            name="Home"
            route="/dashboard"
            icon={
              <Image
                src="/images/dashboard/home.svg"
                alt="Home"
                width={10}
                height={10}
                priority
              />
            }
          />
          <MenuItem
            name="Your Business"
            route="/dashboard/business"
            icon={
              <Image
                src="/images/dashboard/business.svg"
                alt="Image 1"
                width={10}
                height={10}
                priority
              />
            }
          />
          <MenuItem
            name="Disbursement"
            route="/dashboard/disbursement"
            icon={
              <Image
                src="/images/dashboard/disbursement.svg"
                alt="Image 1"
                width={24}
                height={0}
                priority
              />
            }
          />
          <MenuItem
            name="Collections"
            route="/dashboard/collections"
            icon={
              <Image
                src="/images/dashboard/collections.svg"
                alt="Collections"
                width={10}
                height={10}
                priority
              />
            }
          />
          <MenuItem
            name="E-Commerce"
            route="/dashboard/ecommerce"
            icon={
              <Image
                src="/images/dashboard/ecommerce.svg"
                alt="ECommerce"
                width={10}
                height={10}
                priority
              />
            }
          />

          <MenuItem
            name="Loan"
            route="/dashboard/loan"
            icon={
              <Image
                src="/images/dashboard/logout.svg"
                alt="Loan"
                width={10}
                height={10}
                priority
              />
            }
          />
          <MenuItem
            name="Settings"
            route="/dashboard/settings"
            icon={
              <Image
                src="/images/dashboard/settings.svg"
                alt="Settings"
                width={10}
                height={10}
                priority
              />
            }
          />
          <MenuItem
            name="Log Out"
            route="/contact"
            icon={
              <Image
                src="/images/dashboard/logout.svg"
                alt="Log Out"
                width={10}
                height={10}
                priority
              />
            }
          />
        </>
      );
    }
  };

  return (
    <>
      <div style={styles}>
        <div className="">
          <Link href="/dashboard">
            <Image
              src="/images/sarepay-logo.svg"
              alt="Image 1"
              width={40}
              height={40}
              priority
            />
          </Link>
        </div>
        <div className="flex flex-col">{renderBusinessSidebar()}</div>
      </div>
      {show ? <ModalOverlay /> : <></>}
    </>
  );
};

export default DashboardSidebar;
