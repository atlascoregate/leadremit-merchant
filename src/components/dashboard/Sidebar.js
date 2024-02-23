// @/components/Layout/Sidebar.js
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

import Image from "next/image";

export default function Sidebar({ show, setter }) {
  const router = useRouter();

  // Define our base class
  const className =
    "bg-black w-[250px] transition-[margin-left] ease-in-out duration-500 fixed md:static top-0 bottom-0 left-0 z-40";
  // Append class based on state of sidebar visibility
  const appendClass = show ? " ml-0" : " ml-[-250px] md:ml-0";

  // Clickable menu items
  const MenuItem = ({ icon, name, route }) => {
    // Highlight menu item based on currently displayed route
    const colorClass =
      router.pathname === route
        ? "text-white"
        : "text-white/50 hover:text-white";

    return (
      <Link
        href={route}
        onClick={() => {
          setter((oldVal) => !oldVal);
        }}
        className={`flex gap-1 [&>*]:my-auto text-md pl-6 py-3 border-b-[1px] border-b-white/10 ${colorClass}`}
      >
        <div className="text-xl flex [&>*]:mx-auto w-[30px]">{icon}</div>
        <div>{name}</div>
      </Link>
    );
  };

  // Overlay to prevent clicks in background, also serves as our close button
  const ModalOverlay = () => (
    <div
      className={`flex md:hidden fixed top-0 right-0 bottom-0 left-0 bg-black/50 z-30`}
      onClick={() => {
        setter((oldVal) => !oldVal);
      }}
    />
  );

  // Conditional rendering based on route
  const renderBusinessSidebar = () => {
    if (router.pathname === "/dashboard/business") {
      return (
        <>
          {/* Replace with content specific to your business */}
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
                className="box-image"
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
                className="box-image"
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
                className="box-image"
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
                className="box-image"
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
                className="box-image"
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
                className="box-image"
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
                className="box-image"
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
                className="box-image"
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
      <div className={`${className}${appendClass}`}>
        <div className="p-2 flex">
          <Link href="/dashboard">
            <Image
              src="/images/sarepay-logo.svg"
              alt="Image 1"
              className="box-image"
              width={10}
              height={10}
              priority
            />
          </Link>
        </div>
        <div className="flex flex-col">{renderBusinessSidebar()}</div>
      </div>
      {show ? <ModalOverlay /> : <></>}
    </>
  );
}
