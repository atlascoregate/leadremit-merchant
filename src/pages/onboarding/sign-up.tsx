import React, { useState } from "react";
import Input from "@/components/input";
import Sidebar from "@/components/onboarding/sidebar";
import Button from "@/components/button";
import Image from "next/image";
import Checkbox from "@/components/checkbox";

const RegisterPage: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isCheckedPEP, setIsCheckedPEP] = useState<boolean>(false);
  const [isCheckedConsent, setIsCheckedConsent] = useState<boolean>(false);

  const handleCheckboxPEPChange = (checked: boolean) => {
    setIsCheckedPEP(checked);
  };

  const handleCheckboxConsentChange = (checked: boolean) => {
    setIsCheckedConsent(checked);
  };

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
        <div className="flex w-full justify-between">
          <div className="flex items-center">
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
        <form className="mt-10" onSubmit={handleSubmit}>
          <h1 className="h1-font">Register Individual Account!</h1>
          <p className="otp-e mt-1">
            For the purpose of industry regulation, your details are required.
          </p>

          <div className="flex flex-wrap mt-5">
            <div className="w-full flex justify-between">
              <div className="w-full sm:w-1/2 md:w-auto flex items-center mb-4 sm:mb-0">
                <Input
                  type="text"
                  placeholder=""
                  value={username}
                  onChange={handleUsernameChange}
                  label="Last Name"
                  className="appInput"
                />
              </div>
              <div className="w-full sm:w-1/2 md:w-auto flex items-center">
                <Input
                  type="text"
                  placeholder=""
                  value={username}
                  onChange={handleUsernameChange}
                  label="First Name"
                  className="appInput"
                />
              </div>
            </div>

            <Input
              type="text"
              placeholder=""
              value={username}
              onChange={handleUsernameChange}
              label="Email"
              className="appInput w-full"
            />

            <Input
              type="number"
              placeholder=""
              value={username}
              onChange={handleUsernameChange}
              label="Phone Number"
              className="appInput w-full"
            />

            <Input
              type="text"
              placeholder=""
              value={username}
              onChange={handleUsernameChange}
              label="BVN"
              className="appInput w-full"
            />
            <Input
              type="password"
              placeholder="Input your password here"
              value={password}
              onChange={handlePasswordChange}
              label="Password"
              className="appInput w-full"
              showPasswordToggle
            />
            <Input
              type="password"
              placeholder="Input your password here"
              value={password}
              onChange={handlePasswordChange}
              label="Password"
              className="appInput w-full"
              showPasswordToggle
            />
          </div>

          <Checkbox
            label="Are you a PEP (Politically Exposed Person)?"
            checked={isCheckedPEP}
            onChange={handleCheckboxPEPChange}
          />
          <br />
          <Checkbox
            label="I consent to the collection and processing of my personal data in line with data regulations as described in the Sarepay Privacy Policy"
            checked={isCheckedConsent}
            onChange={handleCheckboxConsentChange}
          />
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
