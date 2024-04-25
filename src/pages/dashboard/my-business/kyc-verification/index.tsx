import React, { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/dashboard-layout";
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
  const { getKyc, getKycLoading, userKyc } = useKyc();
  const [show, setShow] = useState(false)

  const columns = [
    "",
    "BUSINESS TYPE",
    "STATUS",
    "NOTE",
    "DOCUMENT",
  ];

  const dropDownColumns = [
    "",
    "BUSINESS NAME",
    "CAC NUMBER",
    "DOCUMENT TYPE",
    "DOCUMENT",
  ];

  useEffect(() => {
    getKyc()
  }, [])

  return (
    <DashboardLayout pageTitle="KYC Verification" icon="/images/dashboard/kyc-verification.svg">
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
            <Table columns={columns} className="mt-7">
              <tr key="1">
                <td className="text-sm">  <Image
                  src="/images/dashboard/kyc-dropdown.svg"
                  alt="Active Ellipsis"
                  width={20}
                  height={20}
                  onClick={() => setShow(prevShow => !prevShow)}
                  priority
                /></td>
                <td className="text-sm">{userKyc?.BVN}</td>
                <td className="text-sm">{userKyc?.BVN}</td>
                <td className="text-sm">{userKyc?.BVN}</td>
                <td className="text-sm">{userKyc?.BVN}</td>
              </tr>

            </Table>
            {
              show ? <div>
                <Table columns={dropDownColumns} className="mt-7">
                <tr key="1">
                  <td className="text-sm">  <Image
                    src="/images/dashboard/kyc-dropdown.svg"
                    alt="Active Ellipsis"
                    width={20}
                    height={20}
                    onClick={() => setShow(prevShow => !prevShow)}
                    priority
                  /></td>
                  <td className="text-sm">{userKyc?.BVN}</td>
                  <td className="text-sm">{userKyc?.BVN}</td>
                  <td className="text-sm">{userKyc?.BVN}</td>
                  <td className="text-sm">{userKyc?.BVN}</td>
                </tr>

              </Table>

              <div>

                <h3>Upload Type</h3>

               <div className="flex">
                <p>Upload</p>
                <p>Upload</p>

                <p>Upload</p>


                <p>Upload</p>

                </div>
                </div>
                
                
                
                
                 </div> : null
            }
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Business;
