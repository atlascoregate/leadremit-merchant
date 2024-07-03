import React, { useEffect, useState, useRef } from "react";
import Layout from "@/components/layout";
import { useRouter } from "next/router";
import Image from "next/image";
import FloatingLabelInput from "@/components/floating-input";
import useDisbursement from "@/stores/useDisbursement";
import { notifyError, notifySuccess } from "@/util/utils";
import Button from "@/components/button";
import Loader from "@/components/loader";
import Card from "@/components/Card";

const InterBankOtp = () => {
  const router = useRouter();
  const [otp, setOTP] = useState("");
  const { verifyDisbursementOtp, disburse, disburse_payload } =
    useDisbursement();
  const [isLoading, setIsLoading] = useState(false);
  const userBank =
    typeof window !== "undefined" ? localStorage?.getItem("user-bank") : "";

  const handleChange = async (e: any) => {
    e.preventDefault();
    setOTP(e.target.value);
  };
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setIsLoading(true);
    if (otp === "") {
      notifyError("The OTP field is required.");
    } else {
      const payload = {
        otp: otp,
      };
      try {
        const response = await verifyDisbursementOtp(payload);
        notifySuccess(response.message);
        setIsLoading(false);
        router.push({
          pathname: "/disbursements",
        });
      } catch (error) {
        notifyError((error as Error).message);
      }
    }
  };
  return (
    <Layout
      pageTitle="Disbursement Details"
      icon="/images/dashboard/logout.svg"
    >
      <div>
        <div>
          <Image
            src="/images/arrow-back.svg"
            className="cursor-pointer pb-10"
            width={36}
            height={36}
            onClick={() => router.back()}
            alt="back icon"
          />
        </div>
        <Card>
          <div className="flex items-center gap-10 py-5">
            <div>
              <h6 className="text-2xl font-semibold">
                Confirm Interbank Details
              </h6>
              {/* <p className="mt-5">Send money with ease</p> */}
              <p className="my-5">
                An OTP has been sent to your mail. Please check and confirm
              </p>
              <FloatingLabelInput
                label="OTP"
                name="otp"
                id="otp"
                type="text"
                htmlFor="otp"
                value={otp}
                onChange={handleChange}
              />

              <Button
                text={isLoading ? <Loader /> : "Continue"}
                ariaLabel="Continue Button"
                disabled={isLoading}
                primary
                onClick={handleSubmit}
              />
            </div>

            <div>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-3 gap-4">
                <div className="p-4">
                  <p className="text-[#8C8C8C] text-sm">Beneficiary Bank</p>
                  <h6 className="">{userBank}</h6>
                </div>

                <div className="p-4">
                  <p className="text-[#8C8C8C] text-sm">Account Number</p>
                  <h6 className="">{disburse_payload?.account_number}</h6>
                </div>

                <div className="p-4">
                  <p className="text-[#8C8C8C] text-sm">Beneficiary Name</p>
                  <h6 className="">{disburse_payload?.account_name}</h6>
                </div>

                <div className="p-4">
                  <p className="text-[#8C8C8C] text-sm">Amount to be sent </p>
                  <h6 className="">{disburse_payload?.amount}</h6>
                </div>
                <div className="p-4">
                  <p className="text-[#8C8C8C] text-sm">Fee</p>
                  <h6 className="">{disburse?.total_charge}</h6>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default InterBankOtp;
