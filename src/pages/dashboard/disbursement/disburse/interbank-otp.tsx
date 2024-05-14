import React, { useEffect, useState, useRef } from "react";
import Layout from "@/components/layout/dashboard-layout";
import { useRouter } from "next/router";
import Image from "next/image";
import FloatingLabelInput from "@/components/floating-input";
import useDisbursement from "@/stores/useDisbursement";
import Notify from "@/util/notify";
import Button from "@/components/button";


const InterBankOtp = () => {

    const router = useRouter();
    const [otp, setOTP] = useState("");
    const { verifyDisbursementOtp } = useDisbursement();
    const inputRefs = useRef<HTMLInputElement[]>([]);

    const handleChange = async (e: any) => {
        e.preventDefault();
        setOTP(e.target.value);
    };
    const handleSubmit = async (e: any) => {
        e.preventDefault();
        if (otp === "") {
            Notify.error("The OTP field is required.")
        } else {
            const payload = {

                otp: otp
            };
            try {
                const response = await verifyDisbursementOtp(payload);
                Notify.success(response.message)
                router.push({
                    pathname: "/dashboard",
                });
            } catch (error) {
                Notify.error((error as Error).message)
            }
        }
    };
    return (
        <Layout pageTitle="Disbursement Details" icon="/images/dashboard/logout.svg">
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

                <div className="lg:mx-20 lg:my-10 bg-white rounded p-10">
                    <div>
                        <h6 className="openSansBold text-2xl">Confirm Interbank Details</h6>
                        <p>Send money with ease </p>
                    </div>
                    <div className="flex w-full">
                    <div>
                        <p>An OTP has been sent to your mail. Please check and confirm</p>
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
                            className="!w-4/5 mt-5"
                            text="Continue"
                            ariaLabel="Continue Button"
                            primary
                            onClick={handleSubmit}
                        />
</div>




<div >
                    
                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-3 gap-4">

                        <div className="p-4"> <p className="text-[#8C8C8C] text-sm">Beneficiary Bank</p>
                            <h6 className="openSansBold">bbb</h6></div>

                        <div className="p-4"><p className="text-[#8C8C8C] text-sm">Account Number</p>
                        <h6 className="openSansBold">bbbb</h6></div>

                        <div className="p-4"> <p className="text-[#8C8C8C] text-sm">Beneficiary Name</p>
                        <h6 className="openSansBold">bbb</h6></div>

                        <div className="p-4">  <p className="text-[#8C8C8C] text-sm">Amount to be sent </p>
                        <h6 className="openSansBold">bb</h6></div>

                        <div className="p-4">  <p className="text-[#8C8C8C] text-sm">Beneficiary receives</p>
                        <h6 className="openSansBold">bbb</h6></div>

                        <div className="p-4"> <p className="text-[#8C8C8C] text-sm">Fee</p>
                        <h6 className="openSansBold">bbb</h6></div>
                    </div>
                </div>
</div>

                    </div>
                </div>
        </Layout>
    );
};

export default InterBankOtp;
