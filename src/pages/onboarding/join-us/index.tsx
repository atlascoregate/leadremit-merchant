import React, { useState } from "react";
import Sidebar from "@/components/onboarding/sidebar";
import Image from "next/image";
import BoxComponent from "@/components/box";
import { useRouter } from "next/router";
import Link from "next/link";

const JoinUsPage: React.FC = () => {
  const router = useRouter();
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

  const navigateBack = () => {
    router.back();
  };

  return (
    <div className="flex w-full">
      <Sidebar />
      <div className="w-full lg:w-1/2 md:w-1/2 p-4 lg:p-20 lg:py-10">
        <div className="flex w-full justify-between">
          <div className="flex items-center" onClick={navigateBack}>
            <Image
              src="/images/arrow-back.svg"
              alt="Arrow Back"
              className="eye-icon"
              width={6}
              height={6}
              priority
            />
            <span className="ml-2 infoGrey openSansLight">Back</span>
          </div>
          <Link href="/">
          <h6 className="interLight text-sm">
            Already have an account? <span className="span-font">Sign In</span>
          </h6>
          </Link>
        </div>

        <div className="mt-10">
          <h1 className="h1-font">Join Us!</h1>
          <p className="otp-e mt-1">Choose the best account type for you</p>
          <div className="mt-10">
            <BoxComponent
              imageUrl1="/images/starter.svg"
              headerText="Starter Business"
              descriptionText="For Started Business."
              firstItem="A government-issued ID"
              secondItem="Bank Verification Number (BVN)"
              thirdItem="Social media handle or website"
              imageUrl2="/images/next-icon.svg"
              businessType="starter"
              
            />

            <BoxComponent
              imageUrl1="/images/registered.svg"
              headerText="Registered business account"
              descriptionText="For registered businesses with corporate account information."
              firstItem="A government-issued ID"
              secondItem="Bank Verification Number (BVN)"
              thirdItem="Social media handle or website"
              fourthItem="Business Registration Number"
              imageUrl2="/images/next-icon.svg"
              businessType="registered"
            />

            <BoxComponent
              imageUrl1="/images/non-profit.svg"
              headerText="Non-profit Entites"
              descriptionText="For charity organisations, NGOs, Churches, Mosques and others."
              firstItem="A government-issued ID"
              secondItem="Bank Verification Number (BVN)"
              thirdItem="Social media handle or website"
              fourthItem="CAC documents"
              fifthItem="Constitution/Memorandum of Guidance. "
              imageUrl2="/images/next-icon.svg"
              businessType="non-profit"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default JoinUsPage;
