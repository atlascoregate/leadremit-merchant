import React from "react";
import Layout from "../../../../components/layout/dashboard-layout";
import DashboardNavbar from "../../../../components/dashboard/navbar";
import Image from "next/image";
import Button from "@/components/button";
import Link from "next/link";

interface SubAccountsProps {
  title: string;
}

const SubAccounts: React.FC<SubAccountsProps> = ({ title }) => {
  return (
    <Layout pageTitle={title}>
      <div>
        <DashboardNavbar />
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
            <Link href="/dashboard/my-business/sub-accounts/form">
              <Button
                className="openSansLight text-white businessButton text-xs p-4 rounded"
                text="Add New Sub Account "
                ariaLabel="Add New Sub Account"
              />
            </Link>
          </div>

        </div>
      </div>
    </Layout>
  );
};

export default SubAccounts;
