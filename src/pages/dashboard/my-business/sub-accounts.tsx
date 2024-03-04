import React from "react";
import Layout from "../../../components/layout/dashboard-layout";
import DashboardNavbar from "../../../components/dashboard/navbar";
import Image from "next/image";
import Button from "@/components/button";

interface SubAccountsProps {
  title: string;
}

const SubAccounts: React.FC<SubAccountsProps> = ({ title }) => {
  return (
    <Layout pageTitle={title}>
      <div>
        <DashboardNavbar />
        <div className="m-24 bg-white rounded py-24 ">
         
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
            <p className="text-center pt-2 openSansRegular text-sm">We couldn't find any sub account to this account</p>
           <div className="flex justify-center pt-5">
           <Button
              className="openSansLight text-white businessButton text-xs p-4 rounded"
              text="Add New Sub Account "
              ariaLabel="Add New Sub Account"
            />
           </div>
          
        </div>
      </div>
    </Layout>
  );
};

export default SubAccounts;
