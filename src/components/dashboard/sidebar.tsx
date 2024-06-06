import React, { useState, useEffect, Fragment } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import Image from "next/image";
import { notifyError, notifySuccess } from "@/util/utils";
import Cookies from "js-cookie";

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
  const handleLogOut = async (values: any) => {
    try {
      Cookies.remove('accessToken');
      localStorage.clear()
      notifySuccess("Logged Out");
      router.push({
        pathname: "/onboarding/sign-in",
      });
    } catch (error) {
      notifyError("Log Out Failed");
    }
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
    const activeClassName = isActive
      ? "p-3 rounded-lg bg-white"
      : "hover:bg-white hover:bg-opacity-10 hover:p-3 hover:rounded-md";
    return (
      <div className="flex items-center justify-between pr-0.5">
        <Link
          href={route}
          onClick={() => {
            setter((oldVal) => !oldVal);
          }}
          className={`flex items-center gap-4 mt-7 p-3 w-[89%] ${activeClassName}`}
        >
          <div>{icon}</div>
          <div
            className={`text-sm font-semibold poppinsRegular ${isActive ? "text-primary poppinsRegular" : "menuItemText"
              }`}
          >
            {name}
          </div>
        </Link>
        {isActive && (
          <div className="w-[6px] mt-7 h-10 bg-white rounded-[40px]"></div>
        )}
      </div>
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

  const renderSidebarMenu = () => {
    const commonMenu = (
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
          route="/dashboard/your-business/kyc-verification"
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
          route="/dashboard/disbursements"
          icon={
            <Image
              src="/images/dashboard/disbursement/disbursement.svg"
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
              src="/images/dashboard/loans.svg"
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
        <div className="mt-10" onClick={handleLogOut}>
          <MenuItem
            name="Log Out"
            route=""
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

    if (router.pathname.includes("/dashboard/your-business")) {
      return (
        <>
          <div className="flex mt-10" onClick={navigateBack}>
            <Image
              src="/images/arrow-back2.svg"
              alt="arrow-back"
              width={9}
              height={3.5}
              priority
            />
            <p className="ml-3 poppinsRegular text-[#a4b0c3] text-sm cursor-pointer">
              Main Menu
            </p>
          </div>

          <h1 className="mt-12 text-white openSansBold">Your Business</h1>

          <MenuItem
            name="Kyc Verification"
            route="/dashboard/your-business/kyc-verification"
            icon={
              <Image
                src="/images/dashboard/your-business/kyc-verification.svg"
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
            route="/dashboard/your-business/webhook"
            icon={
              <Image
                src="/images/dashboard/your-business/webhook.svg"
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
            route="/dashboard/your-business/sub-accounts"
            icon={
              <Image
                src="/images/dashboard/your-business/sub-accounts.svg"
                alt="Sub Accounts"
                className="menuDash"
                width={20}
                height={20}
                priority
              />
            }
          />
          <MenuItem
            name="Settlement Accounts"
            route="/dashboard/your-business/settlement-accounts"
            icon={
              <Image
                src="/images/dashboard/your-business/settlement-accounts.svg"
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
            route="/dashboard/your-business/settlement-history"
            icon={
              <Image
                src="/images/dashboard/your-business/settlement-history.svg"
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
    } else if (router.pathname.includes("/dashboard/disbursements")) {
      return (
        <>
          <div className="flex mt-10" onClick={navigateBack}>
            <Image
              src="/images/arrow-back2.svg"
              alt="arrow-back"
              width={9}
              height={3.5}
              priority
            />
            <p className="ml-3 poppinsRegular text-[#a4b0c3] text-sm cursor-pointer">
              Main Menu
            </p>
          </div>
          <h1 className="mt-12 text-white openSansBold">
            Disbursement History
          </h1>
          <MenuItem
            name="Disbursement History"
            route="/dashboard/disbursements"
            icon={
              <Image
                src="/images/dashboard/disbursement/disbursement-history.svg"
                alt="Disbursement History"
                className="menuDash"
                width={20}
                height={20}
                priority
              />
            }
          />
          <MenuItem
            name="Disbursement"
            route="/dashboard/disbursements/disburse"
            icon={
              <Image
                src="/images/dashboard/disbursement/disbursement-img.svg"
                alt="Disbursement"
                className="menuDash"
                width={20}
                height={20}
                priority
              />
            }
          />
        </>
      );
    } else if (router.pathname.includes("/dashboard/collections")) {
      return (
        <>
          <div className="flex mt-10" onClick={navigateBack}>
            <Image
              src="/images/arrow-back2.svg"
              alt="arrow-back"
              width={9}
              height={3.5}
              priority
            />
            <p className="ml-3 poppinsRegular text-[#a4b0c3] text-sm cursor-pointer">
              Main Menu
            </p>
          </div>
          <h1 className="mt-12 text-white openSansBold">Collections</h1>
          <MenuItem
            name="Collection History"
            route="/dashboard/collections"
            icon={
              <Image
                src="/images/dashboard/collections/collection-history.svg"
                alt="Collection History"
                className="menuDash"
                width={20}
                height={20}
                priority
              />
            }
          />
          <MenuItem
            name="Virtual Accounts"
            route="/dashboard/collections/virtual-accounts"
            icon={
              <Image
                src="/images/dashboard/collections/virtual-accounts.svg"
                alt="Virtual Accounts"
                className="menuDash"
                width={20}
                height={20}
                priority
              />
            }
          />
          <MenuItem
            name="Payment Links"
            route="/dashboard/collections/payment-links"
            icon={
              <Image
                src="/images/dashboard/collections/payment-links.svg"
                alt="Payment Links"
                className="menuDash"
                width={20}
                height={20}
                priority
              />
            }
          />
          <MenuItem
            name="Invoice"
            route="/dashboard/collections/invoice"
            icon={
              <Image
                src="/images/dashboard/collections/invoice.svg"
                alt="Invoice"
                className="menuDash"
                width={20}
                height={20}
                priority
              />
            }
          />
          <MenuItem
            name="Payment Mandate"
            route="/dashboard/collections/payment-mandate"
            icon={
              <Image
                src="/images/dashboard/collections/payment-mandate.svg"
                alt="Payment Mandate"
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
      return commonMenu;
    }
  };

  return (
    <Fragment>
      <aside className="hidden xl:flex flex-col fixed h-screen overflow-y-scroll overflow-x-hidden bg-sarepay pl-3 pt-2 w-[250px] ease-in-out duration-500 top-0 z-9">
        <div>
          <div className="flex">
            <Link href="/dashboard" passHref>
              <Image
                src="/images/sarepay-logo.svg"
                alt="sarePayLogo"
                className="mt-3"
                width={120}
                height={120}
                priority
              />
            </Link>
          </div>
          <div className="flex flex-col mt-6">{renderSidebarMenu()}</div>
        </div>
        {show ? <ModalOverlay /> : <></>}
      </aside>
    </Fragment>
  );
};

export default DashboardSidebar;
