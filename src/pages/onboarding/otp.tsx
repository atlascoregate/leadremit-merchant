import Sidebar from "@/components/onboarding/sidebar";
import Link from "next/link";
import useAuthentication from "@/stores/useAuthentication";
import { useRouter } from "next/router";
import PinInput from "react-pin-input";
import { notifySuccess, notifyError } from "@/util/utils";
import { MultiStepAnimation } from "@/animations";
import { motion } from "framer-motion";
import NoSSR from "@/components/noSSR";
import Button from "@/components/button";
import { useRef, useState } from "react";
import Loader from "@/components/loader";
import Timer, { TimerRef } from '@/components/timer-component';


const OtpPage = () => {
  const router = useRouter();
  const [otp, setOtp] = useState("");
  const timerRef = useRef<TimerRef>(null);
  const [resendOtpLoading, setResendOtpLoading] = useState(false);
  const [verifyOtpLoading, setVerifyOtpLoading] = useState(false);
  const { source } = router.query;
  const { verifyOtp, resendOtp, forgotPasswordOtp, verify_reference } = useAuthentication();
  const userEmail = typeof window !== "undefined" ? localStorage?.getItem("user-email") : "";

  const resendOtpSubmit = async (e: any) => {
    setResendOtpLoading(true)
    try {
      const response = await resendOtp(verify_reference);
      notifySuccess(response.message);
      setResendOtpLoading(false)
      if (timerRef.current) {
        timerRef.current.resetTimer();
      }
    } catch (error) {
      notifyError((error as Error).message);
      setResendOtpLoading(false)
    }
  };

  const handleSubmit = async (values: any) => {
    setVerifyOtpLoading(true);
    const payload = {
      verify_reference,
      otp: otp,
    };
    try {
      if (source === "sign-in") {
        await verifyOtp(payload);
        router.push({
          pathname: "/dashboard",
        });
      } else {
        const response = await forgotPasswordOtp(payload);
        notifySuccess(response.message);
        setVerifyOtpLoading(false);
        router.push({
          pathname: "/onboarding/reset-password",
        });
      }
    } catch (error) {
      notifyError((error as Error).message);
    } finally {
      setVerifyOtpLoading(false);
    }
  };

  return (
    <NoSSR>
      <div className="flex w-full">
        <Sidebar />
        <div className="w-full lg:w-1/2 md:w-1/2 p-4 lg:p-20 lg:py-10">
          <div className="flex w-full justify-end">
            <h6 className="interLight text-sm">
              Already have an account?{" "}
              <Link href="/onboarding/sign-in" className="span-font">
                Sign In
              </Link>
            </h6>
          </div>
          <motion.div
            className="mt-40"
            variants={MultiStepAnimation}
            initial="hidden"
            animate="visible"
          >
            <h1 className="h1-font">OTP Verification</h1>
            <p className="otp-e mt-1 mb-2">
              We will send you one time password this email address</p>
            <h6 className="otp-email mb-8">({userEmail})</h6>
            <PinInput
              length={8}
              initialValue=""
              type="numeric"
              inputMode="number"
              onComplete={(value) => { setOtp(value) }}
              style={{
                display: "flex",
                gap: "12px",
              }}
              inputStyle={{
                border: "1px solid #d6d7df",
                borderRadius: "5px",
                background: "#f4f5fb",
              }}
              inputFocusStyle={{ border: "2px solid #164988" }}
              autoSelect={true}
              regexCriteria={/^[0-9]*$/}
            />
            <div className="flex justify-center">
              <Button
                className="mt-5"
                onClick={handleSubmit}
                text={verifyOtpLoading ? <Loader /> : "Continue"}
                ariaLabel="Sign In Button"
                disabled={verifyOtpLoading}
                primary
              />
            </div>
            <div className="mt-5">
            <Timer ref={timerRef} initialSeconds={300} expiredText="OTP Has Expired!" />
              <p
                className="text-center timer-font font-semibold mt-5 cursor-pointer">
                Didn&apos;t receive an OTP? &nbsp;
                <span className={`timer-font-span ${resendOtpLoading ? 'inactive cursor-not-allowed' : 'cursor-pointer'}`} onClick={!resendOtpLoading ? resendOtpSubmit : undefined}>
                  RE-SEND
                </span>

              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </NoSSR>
  );
};

export default OtpPage;
