import React, { useState } from "react";
import Input from "@/components/input";
import Sidebar from "@/components/onboarding/sidebar";
import Button from "@/components/button";
import Image from "next/image";
import Checkbox from "@/components/checkbox";

const RegisterPage: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isChecked, setIsChecked] = useState<boolean>(false);

  const handleCheckboxChange = (checked: boolean) => {
    setIsChecked(checked);
  };

  const handleUsernameChange = (value: string) => {
    setUsername(value);
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
  };

  return (
    <div className="flex w-full">
      <Sidebar />
      <div className="w-full lg:w-1/2 md:w-1/2 p-4 lg:p-20 lg:py-10">
        <div className="flex w-full justify-between">
          <div className="flex">
            <Image
              src="/images/arrow-back.svg"
              alt="Arrow Back"
              className="eye-icon"
              width={6}
              height={6}
              priority
            />
            <span>Back</span>
          </div>
          <h6 className="h6-font">
            Already have an account? <span className="span-font">Sign In</span>
          </h6>
        </div>
        <form className="mt-10">
          <h1 className="h1-font">Register Individual Account!</h1>
          <p className="otp-e mt-1">
            For the purpose of industry regulation, your details are required.
          </p>

          <div className="flex justify-between">
            <Input
              type="text"
              placeholder="Input your email in here"
              value={username}
              onChange={handleUsernameChange}
              label="Email"
            />

            <Input
              type="text"
              placeholder="Input your email in here"
              value={username}
              onChange={handleUsernameChange}
              label="Email"
            />
          </div>

          <Input
            type="text"
            placeholder="Input your email in here"
            value={username}
            onChange={handleUsernameChange}
            label="Email"
          />
          <Input
            type="text"
            placeholder="Input your email in here"
            value={username}
            onChange={handleUsernameChange}
            label="Email"
          />
          <Input
            type="text"
            placeholder="Input your email in here"
            value={username}
            onChange={handleUsernameChange}
            label="Email"
          />
          <Input
            type="password"
            placeholder="Input your password in here"
            value={password}
            onChange={handlePasswordChange}
            label="Password"
            showPasswordToggle
          />
          <Input
            type="password"
            placeholder="Input your password in here"
            value={password}
            onChange={handlePasswordChange}
            label="Password"
            showPasswordToggle
          />
          <Checkbox
            label="Are you a PEP (Politically Exposed Person)"
            checked={isChecked}
            onChange={handleCheckboxChange}
          />

          <Checkbox
            label="I consent to the collection and processing of my personal data in line with data regulations as described in the Sarepay Privacy Policy"
            checked={isChecked}
            onChange={handleCheckboxChange}
          />
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
