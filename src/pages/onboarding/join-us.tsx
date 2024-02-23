import React, { useState } from "react";
import Input from "@/components/input";
import Sidebar from "@/components/onboarding/sidebar";
import Image from "next/image";
import Checkbox from "@/components/checkbox";
import BoxComponent from "@/components/box";

const JoinUsPage: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isChecked, setIsChecked] = useState(false);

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
          <div className="flex items-center">
            <Image
              src="/images/arrow-back.svg"
              alt="Arrow Back"
              className="eye-icon"
              width={6}
              height={6}
              priority
            />
            <span className="ml-2">Back</span>
          </div>
          <h6 className="h6-font">
            Already have an account? <span className="span-font">Sign In</span>
          </h6>
        </div>

        <div className="mt-10">
          <h1 className="h1-font">Join Us!</h1>
          <p className="otp-e mt-1">Choose the best account type for you</p>
          <div className="mt-10">
            <BoxComponent
              imageUrl1="/images/polygon.svg"
              headerText="Starter Business"
              descriptionText="For Started Business."
              firstItem="A government-issued ID"
              secondItem="Bank Verification Number (BVN)"
              thirdItem="Social media handle or website"
              imageUrl2="/images/next-icon.svg"
            />

            <BoxComponent
              imageUrl1="/images/polygon.svg"
              headerText="Registered business account"
              descriptionText="For registered businesses with corporate account information."
              firstItem="A government-issued ID"
              secondItem="Bank Verification Number (BVN)"
              thirdItem="Social media handle or website"
              fourthItem="Business Registration Number"
              imageUrl2="/images/next-icon.svg"
            />

            <BoxComponent
              imageUrl1="/images/polygon.svg"
              headerText="Non-profit Entites"
              descriptionText="For charity organisations, NGOs, Churches, Mosques and others."
              firstItem="A government-issued ID"
              secondItem="Bank Verification Number (BVN)"
              thirdItem="Social media handle or website"
              fourthItem="CAC documents"
              fifthItem="Constitution/Memorandum of Guidance. "
              imageUrl2="/images/next-icon.svg"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default JoinUsPage;
