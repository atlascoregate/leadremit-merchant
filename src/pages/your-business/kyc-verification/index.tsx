import React, { useEffect, useState } from "react";
import Layout from "@/components/layout";
import Button from "@/components/button";
import Link from "next/link";
import useKyc from "@/stores/useKyc";
import useAuthentication from "@/stores/useAuthentication";
import { useRouter } from "next/router";
import EmptyState from "@/components/EmptyState";
import Image from "next/image";
import moment from "moment";
import WebPageTitle from "@/components/WebPageTitle";


interface BusinessProps {
  title: string;
}

interface Field {
  key: string;
  value: string;
}

interface UserKyc {
  created_at: string;
  status: string;
  fields: Field[];
}

const Business: React.FC<BusinessProps> = ({ title }) => {
  useAuthentication();
  const { getKyc, userKyc, getKycLoading } = useKyc();
  const [show, setShow] = useState(false);
  const router = useRouter();
  const columns = ["", "Business Type", "Status", "Note", "Document"];

  const Card: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return <div className="bg-white rounded-md shadow-md">{children}</div>;
  };

  const toggleShow = () => {
    setShow(!show);
  };

  const formatDate = (date: any) => {
    return moment(date).format("YYYY-MM-DD");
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
        ) : userKyc && userKyc.fields.length !== 0 ? (
          <Card>
            <div className="flex justify-between p-5">
              <h6 className={`text-center font-bold py-3 px-3 ${userKyc.status === "Approved"
                ? "sarepayPrimary"
                : "text-danger"
                }`}>KYC Status: {userKyc.status}</h6>
              <Link href="/your-business/kyc-verification/kyc-form">
                <Button text="Submit New Document" ariaLabel="Submit New Document" disabled={userKyc.status !== 'Rejected'} primary medium/>
              </Link>
            </div>
            <div className="grid grid-cols-5 bg-[#F5F8FA] p-2">
              {columns.map((item, index) => (
                <p key={index.toString() + item} className="text-[#6E6893] font-bold uppercase">
                  {item}
                </p>
              ))}
            </div>
            <div className="grid grid-cols-5 p-2 items-center">
              <Image
                src="/images/dashboard/your-business/kyc-dropdown.svg"
                onClick={toggleShow}
                width={20}
                height={20}
                alt="KYC Dropdown"
              />
              {userKyc.fields.slice(0, 1).map((item: Field, index: number) => (
                <p key={index.toString() + item.value}>{item.value}</p>
              ))}
              <p className={`font-bold ${userKyc.status === "Approved"
                ? "sarepayPrimary"
                : "text-danger"
                }`}>{userKyc.status}</p>
              {userKyc.fields.slice(1, 3).map((item: Field, index: number) => (
                <p key={index.toString() + item.value}>{item.value}</p>
              ))}
            </div>
            {show && (
              <>
                <div className="grid grid-cols-5 gap-4 p-4 bg-[#D9D5EC]">
                  <h3 className="text-[#6E6893] font-semibold text-sm">DATE</h3>
                  <h3 className="text-[#6E6893] font-semibold text-sm">USER STATUS</h3>
                  <h3 className="text-[#6E6893] font-semibold text-sm">NOTE</h3>
                  <h3 className="text-[#6E6893] font-semibold text-sm">BVN</h3>
                </div>
                <div className="grid grid-cols-5 gap-4 p-4">
                  <p>{formatDate(userKyc.created_at)}</p>
                  <p className={`font-bold ${userKyc.status === "Verified"
                    ? "text-[green]"
                    : "text-danger"
                    }`}>{userKyc.status}</p>
                  <p>
                    {userKyc.fields.find((field: Field) => field.key === 'Note')?.value || "N/A"}
                  </p>
                  <p>
                    {userKyc.fields.find((field: Field) => field.key === 'BVN')?.value || "N/A"}
                  </p>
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
