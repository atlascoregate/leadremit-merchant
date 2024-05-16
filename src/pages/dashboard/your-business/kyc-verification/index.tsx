import React, { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/dashboard-layout";
import Table from "@/components/table";
import Button from "@/components/button";
import Image from "next/image";
import Link from "next/link";
import useKyc from "@/stores/useKyc";
import useAuthentication from "@/stores/useAuthentication";
import { useRouter } from "next/router";

interface BusinessProps {
  title: string;
}

const Business: React.FC<BusinessProps> = ({ title }) => {
  useAuthentication();
  const { getKyc, getKycLoading, userKyc } = useKyc();
  const [show, setShow] = useState(false)
  const router = useRouter();


  const columns = [
    "s/n",
    "label",
    "value",
  ];

  useEffect(() => {
    getKyc()
  }, [])

  return (
    <DashboardLayout pageTitle="KYC Verification" icon="/images/dashboard/your-business/kyc-verification.svg">
      <div>
        <div className="p-2 md:px-10 mt-20 md:mt-2">
          <div className="bg-white">
            <div className="flex justify-between p-5">
              <h6 className="sarepayGreen openSansBold">You are verified</h6>
              <Link href="/dashboard/your-business/kyc-verification/kyc-form">
                <Button
                  text="Submit New Document"
                  ariaLabel="Submit New Document"
                  primary
                  medium
                /></Link>
            </div>
            <Table columns={columns} className="mt-7">
                {userKyc?.map((item: any, index: number) => (
                  <tr key={index}>
                    <td className="text-sm px-5 py-6">{index + 1}</td>
                    <td className="text-sm px-5 py-6">{item.label}</td>
                    <td className="text-sm px-5 py-6">{item.value}</td>
                  </tr>
                ))}
              </Table>
          
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Business;
