import React, { useState, useEffect, Fragment } from "react";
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
  const router = useRouter();

  const navigateBack = () => {
    router.back();
  };

  const className =
    "bg-sarepay w-[250px] transition-[margin-left] ease-in-out duration-500 fixed md:static top-0 bottom-0 left-0 z-40 h-full overflow-y-auto";

  const appendClass = show ? " ml-0" : " ml-[-250px] md:ml-0";

  interface MenuItemProps {
    icon: JSX.Element;
    name: string;
    route: string;
  }
  const MenuItem: React.FC<MenuItemProps> = ({ icon, name, route }) => {
    const isActive = router.pathname === route;
    const activeClassName = isActive ? "dashActive" : "";
    return (
      <Link
        href={route}
        onClick={() => {
          setter((oldVal) => !oldVal);
        }}
        className={`flex items-center gap-4 mt-10 p-2 w-[95%] ${activeClassName}`}
      >
        <div>{icon}</div>
        <div className={`text-sm font-semibold ${isActive ? "text-primary" : "menuItemText"}`}>
          {name}
        </div>
      </Link>
    );
  };

  const ModalOverlay = () => (
    <div
      className={`flex md:hidden fixed top-0 right-0 bottom-0 left-0 bg-black/50 z-30`}
      onClick={() => {
        setter((oldVal) => !oldVal);
      }}
    />
  );

  const renderBusinessSidebar = () => {
    if (router.pathname.includes("/dashboard/my-business")) {
      return (
        <>
          <div className="flex mt-10" onClick={navigateBack}>
            <Image
              src="/images/arrow-back.svg"
              alt="arrow-back"
              width={5}
              height={5}
              priority
            />
            <p className="ml-3 openSansRegular sarepayAsh text-sm">Main Menu</p>
          </div>

          <h1 className="mt-12 text-white openSansBold">Your Business</h1>

          <MenuItem
            name="Kyc Verification"
            route="/dashboard/my-business/kyc-verification"
            icon={
              <Image
                src="/images/dashboard/kyc-verification.svg"
                alt="Kyc Verification"
                className="menuDash"
                width={20}
                height={20}
                priority
              />
            }
          />

          <MenuItem
            name="Webhook"
            route="/dashboard/my-business/webhook"
            icon={
              <Image
                src="/images/dashboard/webhook.svg"
                alt="Webhook"
                className="menuDash"
                width={20}
                height={20}
                priority
              />
            }
          />
          <MenuItem
            name="Sub Accounts"
            route="/dashboard/my-business/sub-accounts"
            icon={
              <Image
                src="/images/dashboard/sub-accounts.svg"
                alt="Sub Accounts"
                className="menuDash"
                width={20}
                height={20}
                priority
              />
            }
          />
          <MenuItem
            name="Settlements Accounts"
            route="/dashboard/my-business/settlement-accounts"
            icon={
              <Image
                src="/images/dashboard/settlement-accounts.svg"
                alt="Settlements Accounts"
                className="menuDash"
                width={20}
                height={20}
                priority
              />
            }
          />
          <MenuItem
            name="Settlements History"
            route="/dashboard/my-business/settlement-history"
            icon={
              <Image
                src="/images/dashboard/settlement-history.svg"
                alt="Settlements History"
                className="menuDash"
                width={20}
                height={20}
                priority
              />
            }
          />
        </>
      );
    } else {
      return (
        <>
          <MenuItem
            name="Dashboard"
            route="/dashboard"
            icon={
              <Image
                src="/images/dashboard/boxes.svg"
                alt="Home"
                className="menuImage"
                width={20}
                height={20}
                priority
              />
            }
          />
          <MenuItem
            name="Your Business"
            route="/dashboard/my-business/kyc-verification"
            icon={
              <Image
                src="/images/dashboard/business.svg"
                alt="Image 1"
                className="menuImage"
                width={20}
                height={20}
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
                className="menuImage"
                width={20}
                height={20}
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
                className="menuImage"
                width={20}
                height={20}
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
                className="menuImage"
                width={20}
                height={20}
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
                className="menuImage"
                width={20}
                height={20}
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
                className="menuImage"
                width={20}
                height={20}
                priority
              />
            }
          />
          <div className="mt-10">
            <MenuItem
              name="Log Out"
              route="/contact"
              icon={
                <Image
                  src="/images/dashboard/logout.svg"
                  alt="Log Out"
                  className="menuImage"
                  width={20}
                  height={20}
                  priority
                />
              }
            />
          </div>
        </>
      );
    }
  };

  return (
    <Fragment>
      <aside className="hidden xl:flex flex-col fixed h-screen overflow-y-scroll overflow-x-hidden bg-sarepay pl-3 pt-5 w-[250px] ease-in-out duration-500 top-0 z-40">
        <div>
          <div className="flex">
            <Link href="/dashboard" passHref>
              <Image
                src="/images/sarepay-logo.svg"
                alt="sarePayLogo"
                className="mt-5"
                width={120}
                height={120}
                priority
              />
            </Link>
          </div>
          <div className="flex flex-col mt-20">{renderBusinessSidebar()}</div>
        </div>
        {show ? <ModalOverlay /> : <></>}
      </aside>
    </Fragment>
  );
};

export default DashboardSidebar;
