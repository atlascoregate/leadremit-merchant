import React, { useState, useRef, ChangeEvent, KeyboardEvent } from "react";
import Sidebar from "@/components/onboarding/sidebar";
import Button from "@/components/button";
import Link from "next/link";
import useAuthentication from "@/stores/useAuthentication";
import { useRouter } from "next/router";
import Notify from "@/util/notify";
import { forgotPasswordOtp } from "@/services/authentication";


const OtpPage: React.FC = () => {
  const router = useRouter();
  const { source } = router.query;
  const [otp, setOTP] = useState<string[]>(["", "", "", "", "", "", "", ""]);
  const { verifyOtp, resendOtp , forgotPasswordOtp } = useAuthentication();
  const inputRefs = useRef<HTMLInputElement[]>([]);
  const { verify_reference } = useAuthentication()
  const userEmail = typeof window !== 'undefined' ? localStorage.getItem('user-email') : '';

  const handleChange = (index: number, value: string) => {
    if (!isNaN(Number(value)) && value !== "") {
      const newOTP = [...otp];
      newOTP[index] = value;
      setOTP(newOTP);

      if (index < 3 && value !== "") {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && index > 0 && otp[index] === "") {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (source === "sign-in") {
      if (otp.every(value => value === "")) {
        Notify.error("The OTP field is required.")
      } else {
        const payload = {
          verify_reference,
          otp: otp.join("")
        };
        try {
          const response = await verifyOtp(payload);
          Notify.success(response.message)
          router.push({
            pathname: "/dashboard",
          });
        } catch (error) {
          Notify.error((error as Error).message)
        }
      }
    } else if (source === "forgot-password" ) {
      if (otp.every(value => value === "")) {
        Notify.error("The OTP field is required.")
      } else {
        const payload = {
          verify_reference,
          otp: otp.join("")
        };
        try {
          const response = await forgotPasswordOtp(payload);
          Notify.success(response.message)
          router.push({
            pathname: "/onboarding/reset-password",
          });
        } catch (error) {
          Notify.error((error as Error).message)
        }
      }
    }
  };

  const resendOtpSubmit = async (e: any) => {
    e.preventDefault();
    try {
      const response = await resendOtp(verify_reference);
      Notify.success(response.message)
    } catch (error) {
      Notify.error((error as Error).message)
    }

  };
  return (
    <div className="flex w-full">
      <Sidebar />
      <div className="w-full lg:w-1/2 md:w-1/2 p-4 lg:p-20 lg:py-10">
        <div className="flex w-full justify-end">
          <h6 className="interLight text-sm">
            Already have an account? <Link href="/onboarding/sign-in" className="span-font">Sign In</Link>
          </h6>
        </div>
        <div className="mt-40">
          <h1 className="h1-font">OTP Verification</h1>
          <p className="otp-e mt-1">
            We will send you one time password this email address.
          </p>
          <h6 className="otp-email mt-1">({userEmail} )</h6>
          <form>
            <div className="flex mt-10 otpInput">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) =>
                    (inputRefs.current[index] = el as HTMLInputElement)
                  }
                  type="text"
                  maxLength={1}
                  className="border w-10 mr-2"
                  value={digit}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    handleChange(index, e.target.value)
                  }
                  onKeyDown={(e: KeyboardEvent<HTMLInputElement>) =>
                    handleKeyDown(index, e)
                  }
                />
              ))}
            </div>
            <Link href="/">
              <Button
                className="w-4/5 text-center text-white mt-5 p-3 rounded sarepayBlue cursor-pointer"
                text="Continue"
                ariaLabel="Continue Button"
                onClick={handleSubmit}
              />
            </Link>
          </form>
          <div className="mt-5">
            <p className="text-center timer-font">00:120 Sec</p>
            <p className="text-center timer-font mt-5 cursor-pointer" onClick={resendOtpSubmit}>
              Didn’t receive code ?
              <span className="timer-font-span"> RE-SEND</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtpPage;
