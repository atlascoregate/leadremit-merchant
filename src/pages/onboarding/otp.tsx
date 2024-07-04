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
import { useEffect, useState } from "react";
import Loader from "@/components/loader";
import CountdownTimer from "@/components/countdown-timer";
import WebPageTitle from "@/components/WebPageTitle";

const OtpPage = () => {
  const router = useRouter();
  const [otp, setOtp] = useState("");
  const [resendOtpLoading, setResendOtpLoading] = useState(false);
  const [verifyOtpLoading, setVerifyOtpLoading] = useState(false);
  const [isDisabled, setIsDisabled] = useState(true);
  const [countdown, setCountdown] = useState(60);
  const { source } = router.query;
  const { verifyOtp, resendOtp, forgotPasswordOtp, verify_reference } = useAuthentication();
  const userEmail = typeof window !== "undefined" ? localStorage?.getItem("user-email") : "";

  const resendOtpSubmit = async (e: any) => {
    setResendOtpLoading(true)
    try {
      const response = await resendOtp(verify_reference);
      notifySuccess(response.message);
      setCountdown(30);
      setIsDisabled(true);
      setResendOtpLoading(false);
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

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setIsDisabled(false);
    }
  }, [countdown]);

  return (
<div>
  <WebPageTitle title="OTP | Sarepay Merchant Portal" />
    <NoSSR>
      <div className="flex w-full">
        <Sidebar />
        <div className="w-full lg:w-1/2 md:w-1/2 p-4 lg:p-32 lg:py-10">
          <div className="flex w-full justify-end">
            <h6 className="font-thin text-sm">
              Already have an account?
              <Link href="/onboarding/sign-in" className="ml-1 underline-animation sarepayPrimary font-medium">
                Sign In
              </Link>
            </h6>
          </div>
          <motion.div
            className="mt-52"
            variants={MultiStepAnimation}
            initial="hidden"
            animate="visible"
          >
            <h1 className="font-bold text-2xl">OTP Verification</h1>
            <p className="font-light text-sm mt-2 mb-2">
              We sent you a one time password to this email address</p>
            <h6 className="font-bold mb-8">({userEmail})</h6>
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
            <div>
              {isDisabled ? <CountdownTimer initialSeconds={60} /> : <p className="text-center font-bold mt-5">Resend OTP</p>
              }              <p
                className="text-center font-thin cursor-pointer mt-5">
                Didn&apos;t receive an OTP? &nbsp;
                <span
                  className={`font-medium ${isDisabled ? 'cursor-not-allowed opacity-50' : 'sarepayPrimary underline-animation'}`}
                  onClick={isDisabled ? (e) => e.preventDefault() : resendOtpSubmit}
                >
                  {isDisabled ? `Re-Send` : 'Re-Send'}
                </span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </NoSSR>
    </div>
  );
};

export default OtpPage;
