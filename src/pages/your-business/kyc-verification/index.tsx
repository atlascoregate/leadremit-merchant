import React, { useEffect, useState } from "react";
import Layout from "@/components/layout";
import Button from "@/components/button";
import Link from "next/link";
import useKyc from "@/stores/useKyc";
import useAuthentication from "@/stores/useAuthentication";
import { useRouter } from "next/router";
import EmptyState from "@/components/EmptyState";
import Image from "next/image";
import WebPageTitle from "@/components/WebPageTitle";


interface BusinessProps {
  title: string;
}

const Business: React.FC<BusinessProps> = ({ title }) => {
  useAuthentication();
  const { getKyc, userKyc, getKycLoading } = useKyc();
  const [show, setShow] = useState(false);
  const router = useRouter();

  const columns = ["", "Business Type", "Directors Bvn", "Directors Nin"];

  const Card: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return <div className="bg-white rounded-md shadow-md">{children}</div>;
  };

  const toggleShow = () => {
    setShow(!show);
  };

  useEffect(() => {
    getKyc();
  }, [getKyc]);

  return (
    <Layout pageTitle="KYC Verification" icon="kyc">
      <WebPageTitle title="KYC | Sarepay Merchant Portal" />
      <div>
        {getKycLoading.isLoading ? (
          <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-white opacity-75 z-50"></div>
        ) : userKyc?.fields.length !== 0 ? (
          <Card>
            <div className="flex justify-between p-5">
              <h6 className="secondaryColor openSansBold">You are verified</h6>
              <Link href="/your-business/kyc-verification/kyc-form">
                <Button text="Submit New Document" ariaLabel="Submit New Document" primary medium />
              </Link>
            </div>
            <div className="grid grid-cols-4 bg-[#F5F8FA] p-2">
              {columns.map((item, index) => (
                <p key={index.toString() + item} className="text-[#6E6893] font-bold uppercase">
                  {item}
                </p>
              ))}
            </div>
            <div className="grid grid-cols-4 p-2">
              <Image
                src="/images/dashboard/your-business/kyc-dropdown.svg"
                onClick={toggleShow}
                width={20}
                height={20}
                alt="KYC Dropdown"
              />
              {userKyc?.fields.slice(0, 3).map((item: any, index: number) => (
                <p key={index.toString() + item.value}>{item.value}</p>
              ))}
            </div>
            {show && (
              <>
                <div className="grid grid-cols-4 gap-4 p-4 bg-[#D9D5EC]">
                  <h3 className="text-[#6E6893] font-semibold text-sm">DATE</h3>
                  <h3 className="text-[#6E6893] font-semibold text-sm">USER STATUS</h3>
                  <h3 className="text-[#6E6893] font-semibold text-sm">NOTE</h3>
                  <h3 className="text-[#6E6893] font-semibold text-sm">DOCUMENT</h3>
                </div>
                <div className="grid grid-cols-4 gap-4 p-4">
                  <p className="text-[#6E6893] text-sm">{userKyc?.created_at}</p>
                  <p className="text-[#6E6893] text-sm">{userKyc?.status}</p>
                  <p className="text-[#6E6893] text-sm">{userKyc?.fields[13]?.value ? userKyc?.fields[13]?.value : "N/A"}</p>
                  <p className="text-[#6E6893] text-sm">Driver License</p>
                </div>
              </>
            )}
          </Card>
        ) : (
          <EmptyState
            title="No KYC Account Found"
            subTitle="We couldn't find any KYC account for this account"
            image="/images/send-envelope.svg"
          >
            <Button
              text="Add KYC Account"
              ariaLabel="Add KYC Account"
              className="!w-[191px] !h-[48px]"
              onClick={() => router.push(`/your-business/kyc-verification/kyc-form`)}
            />
          </EmptyState>
        )}
      </div>
    </Layout>
  );
};

export default Business;
