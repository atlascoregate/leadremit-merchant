import React from "react";
import Image from "next/image";
import Button from "@/components/button";
import Link from "next/link";
import DashboardLayout from "../../../../components/layout/dashboard-layout";

const SubAccounts = () => {
  return (
    <DashboardLayout pageTitle="Sub Accounts" icon="/images/dashboard/your-business/sub-accounts.svg">
      <div>
        <div className="lg:m-24 bg-white rounded lg:py-24 mt-28 m-2 p-6">
          <div className="flex justify-center">
            <Image
              src="/images/dashboard/coin.svg"
              alt="Sub Accounts Image"
              width={100}
              height={100}
              priority
            />
          </div>
          <h6 className="text-center pt-5 openSansBold">No Sub Account Found</h6>
          <p className="text-center pt-2 openSansRegular text-sm">We couldnt find any sub account to this account</p>
          <div className="flex justify-center pt-5">
            <Link href="/dashboard/your-business/sub-accounts/form">
              <Button
                text="Add New Sub Account "
                ariaLabel="Add New Sub Account"
                className="mt-3"
                primary
                medium
              />
            </Link>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
};

export default SubAccounts;
