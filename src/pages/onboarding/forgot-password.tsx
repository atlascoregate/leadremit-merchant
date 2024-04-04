import React, { useState } from "react";
import Input from "@/components/input";
import Sidebar from "@/components/onboarding/sidebar";
import Button from "@/components/button";
import Link from "next/link";

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleEmailChange = (value: string) => {
    setEmail(value);
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <div className="flex w-full">
      <Sidebar />
      <div className="w-full lg:w-1/2 md:w-1/2 p-4 lg:p-20 lg:py-10">
        <div className="flex w-full justify-end">
          <h6 className="interLight text-sm">
            Already have an account? <span className="span-font">Sign In</span>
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
              value={email}
              onChange={handleEmailChange}
              label="Email"
            />
          </div>
          <div className="flex justify-center mt-5">
            <Button
              className="w-full text-center text-white mt-5 p-3 rounded sarepayBlue"
              text="Send password reset email"
              ariaLabel="Send password reset email"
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
