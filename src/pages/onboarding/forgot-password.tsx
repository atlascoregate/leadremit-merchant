import React, { useState } from "react";
import Input from "@/components/input";
import Sidebar from "@/components/onboarding/sidebar";
import Button from "@/components/button";
import Link from "next/link";
import useAuthentication from "@/stores/useAuthentication";
import { useRouter } from "next/router";
import { toast } from "sonner";
import Notify from "@/util/notify";

const ForgotPassword: React.FC = () => {
  const router = useRouter();
  const { forgotPassword, forgotPasswordLoading } = useAuthentication();
  const [user, setUser] = useState({
    email: "",
  });

  const handleChange = async (e: any) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };


  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!user.email) {
      toast.error("Email are required.");
      return;
    }
    const payload = {
      email: user.email,
    };
    try {
      const response = await forgotPassword(payload);
      Notify.success("Please provide the OTP sent to your email address");
        router.push({
          pathname: "/onboarding/otp",
          query: { source: "forgot-password" }
        });
     
    } catch (error) {
      console.error("Network Error:", error);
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
        <form className="mt-40" onSubmit={handleSubmit}>
          <h1 className="h1-font">Relax, we have you covered.</h1>
          <p className="forgot-e mt-1">
            Provide your email address to reset the password.
          </p>
          <div className="mt-5">
            <Input
              name="email"
              type="text"
              className="appInput"
              placeholder="Input your email in here"
              value={user.email}
              onChange={handleChange}
              label="Email"
            />
          </div>
          <div className="flex justify-center mt-5">
            <Button
              className="w-full text-center text-white mt-5 p-3 rounded sarepayBlue"
              text="Send password reset email"
              ariaLabel="Send password reset email"
              onClick={handleSubmit}
            />
          </div>
        </form>
        <div className="mt-5">
          <p className="text-center rem-font mt-5">
            Remember account password?
            <Link href="/"><span className="rem-font-span"> Login</span></Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
