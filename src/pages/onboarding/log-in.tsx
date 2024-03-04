import React, { useState } from "react";
import Input from "@/components/input";
import Sidebar from "@/components/onboarding/sidebar";
import Button from "@/components/button";
import Image from "next/image";
import Link from "next/link";

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleUsernameChange = (value: string) => {
    setUsername(value);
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
            Don’t have an account? <span className="span-font">Sign Up</span>
          </h6>
        </div>
        <form className="mt-40" onSubmit={handleSubmit}>
          <Input
            type="text"
            placeholder="Input your email in here"
            value={username}
            onChange={handleUsernameChange}
            label="Email"
            className="appInput"
          />
          <Input
            type="password"
            placeholder="Input your password in here"
            value={password}
            onChange={handlePasswordChange}
            label="Password"
            className="appInput"
            showPasswordToggle
          />
          <h5 className="mt-5 flex justify-end forgot-font">
            Forgot Password?
          </h5>
          <Link href="/dashboard">
          <div className="flex justify-center">
            <Button
              className="w-4/5 text-center text-white mt-5 p-3 rounded sarepayBlue"
              text="Sign In"
              ariaLabel="Sign In Button"
            />
          </div>
          </Link>
        </form>
        <div className="flex justify-center mt-5">
          <Image
            src={"/images/lock.svg"}
            alt={"locked"}
            width={10}
            height={24}
            priority
          />
          <span className="ml-3 interLight infoGrey text-xs">Your Info is safely secured</span>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
