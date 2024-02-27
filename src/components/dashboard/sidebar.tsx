import React from "react";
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
    width: "25%",
    padding: "2rem",
  };
  const router = useRouter();

  interface MenuItemProps {
    icon: JSX.Element;
    name: string;
    route: string;
  }

  const MenuItem: React.FC<MenuItemProps> = ({ icon, name, route }) => {
    const isActive = router.pathname === route; // Check if the route matches the current pathname
    const activeClassName = isActive ? "dashActive" : ""; // Define the active className
    return (
      <Link
        href={route}
        onClick={() => {
          setter((oldVal) => !oldVal);
        }}
        className={`flex mt-10 w-full ${activeClassName}`} // Apply the active className conditionally
      >
        <div className="mr-5">{icon}</div>
        <div className="menuItemText">{name}</div>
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
    if (router.pathname === "/dashboard/kyc-verification" || "/dashboard/settlement-history" || "/dashboard/webhook" || "/dashboard/sub-accounts" || "/dashboard/settlement-accounts") {
      return (
        <>
          <div className="flex mt-10">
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
            route="/dashboard/kyc-verification"
            icon={
              <Image
                src="/images/dashboard/business.svg"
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
            route="/dashboard/webhook"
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
            route="/dashboard/sub-accounts"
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
            route="/dashboard/settlement-accounts"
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
            route="/dashboard/settlement-history"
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
            name="Home"
            route="/dashboard"
            icon={
              <Image
                src="/images/dashboard/home.svg"
                alt="Home"
                className="menuDash"
                width={20}
                height={20}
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
                className="menuDash"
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
                className="menuDash"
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
                className="menuDash"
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
                className="menuDash"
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
                className="menuDash"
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
                className="menuDash"
                width={20}
                height={20}
                priority
              />
            }
          />
          <div className="mt-20">
            <MenuItem
              name="Log Out"
              route="/contact"
              icon={
                <Image
                  src="/images/dashboard/logout.svg"
                  alt="Log Out"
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
    <>
      <div style={styles}>
        <div className="">
          <Link href="/dashboard">
            <Image
              src="/images/sarepay-logo.svg"
              alt="Image 1"
              width={150}
              height={150}
              priority
            />
          </Link>
        </div>

        <div className="flex flex-col mt-20">{renderBusinessSidebar()}</div>
      </div>
      {show ? <ModalOverlay /> : <></>}
    </>
  );
};

export default DashboardSidebar;
