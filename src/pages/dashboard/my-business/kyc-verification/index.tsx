import React, { useEffect } from "react";
import Layout from "@/components/layout/dashboard-layout";
import DashboardNavbar from "@/components/dashboard/navbar";
import Table from "@/components/table";
import Button from "@/components/button";
import Image from "next/image";
import Link from "next/link";
import useKyc from "@/stores/useKyc";
import useAuthentication from "@/stores/useAuthentication";

interface BusinessProps {
  title: string;
}

const Business: React.FC<BusinessProps> = ({ title }) => {
  useAuthentication();
  const { getKyc, getKycLoading } = useKyc();

  const data = [
    {
      id: 1,
      img: (
        <Image
          src="/images/dropdown.svg"
          alt="Dropdown-Img"
          width={15}
          height={15}
          priority
        />
      ),
      businessType: <p className="openSansBold text-sm">Starter Business</p>,
      status: (
        <div className="activeButton flex rounded p-1 w-28">
          <Image
            src="/images/active-ellipsis.svg"
            alt="Active Ellipsis"
            width={10}
            height={10}
            priority
          />
          <p className="ml-2 openSansLight text-xs">Active</p>
        </div>
      ),
      note: <p className="openSansLight text-xs">Lorem Ipsum</p>,
      document: <p className="openSansLight text-xs">Driver License</p>,
    },
  ];

  // const columns = [
  //   { key: "img", title: "" },
  //   { key: "businessType", title: "BUSINESS TYPE" },
  //   { key: "status", title: "STATUS" },
  //   { key: "note", title: "NOTE" },
  //   { key: "document", title: "DOCUMENT" },
  // ];


  useEffect(() => {
    getKyc()
      },[])

  return (
    <Layout pageTitle="KYC Verification" icon="/images/dashboard/kyc-verification.svg">
      <div>
        <div className="p-2 md:px-10 mt-20 md:mt-2">
          <div className="bg-white">
            <div className="flex justify-between p-5">
              <h6 className="sarepayGreen openSansBold">You are verified</h6>
              <Link href="/dashboard/my-business/kyc-verification/kyc-form">
                <Button
                  className="openSansLight text-white businessButton text-xs p-2 rounded"
                  text="Submit New Document"
                  ariaLabel="Submit New Document"
                /></Link>
            </div>
            {/* <Table data={data} columns={columns} /> */}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Business;
