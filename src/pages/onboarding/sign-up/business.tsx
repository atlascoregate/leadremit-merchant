import React, { useState } from "react";
import Sidebar from "@/components/onboarding/sidebar";
import Image from "next/image";
import BoxComponent from "@/components/box";
import { useRouter } from "next/router";
import Link from "next/link";
import Button from "@/components/button";
import Modal from "@/components/modal";
import UploadComponent from "@/components/upload-component";
import { signUp } from "@/services/authentication";
import Notify from "@/util/notify";

const JoinUsPage: React.FC = () => {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [isNINModalOpen, setIsNINModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const openNINModal = () => setIsNINModalOpen(true);
  const closeNINModal = () => setIsNINModalOpen(false);
  const openSuccessModal = () => setIsSuccessModalOpen(true);
  const closeSuccessModal = () => setIsSuccessModalOpen(false);
  const handleFileChange = (file: File) => {
    console.log("Selected file:", file);
  };

  const navigateBack = () => {
    router.back();
  };

  const [inputText, setInputText] = useState('');

  const handleChange = (event: any) => {
    setInputText(event.target.value);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const userString = sessionStorage.getItem('userData');
    if (userString == null) {
      Notify.error("Provide neccessary details in the form");
    } else {
      const user = JSON.parse(userString);
      const payload = {
        lastname: user.lastname,
        firstname: user.firstname,
        email: user.email,
        phone: user.phone,
        bvn: user.bvn,
        business_type: "starter",
        password: user.password,
        password_confirmation: user.password_confirmation,
        agree_to_terms: true
      };
      try {
        const response = await signUp(payload);
        openSuccessModal()
      } catch (error) {
        Notify.error((error as Error).message)
      }
    }
  };

  return (
    <>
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
                Already have an account? <Link href="/onboarding/sign-in" className="span-font">Sign In</Link>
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
                onClick={openNINModal}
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
                onClick={openNINModal}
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
                onClick={openNINModal}
              />
            </div>
          </div>
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <div className="flex">
          <div className="w-3/12">
            <Image
              src="/images/cac.svg"
              alt="CAC Image"
              width="100"
              height="100"
              priority
            />
          </div>
          <div>
            <h3 className="openSansBold text-lg">Enter Business Registration Number</h3>
            <p className="text-sm openSansRegular mt-3">Get the latest Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>

            <div className="relative mt-2 rounded-md shadow-sm">
              <input type="text" name="nin" id="nin" className="block w-full text-gray-900 placeholder:text-gray-400 rounded-md bg-[#F4F6F9] p-[0.3rem]" placeholder="" />
              <div className="absolute inset-y-0 right-0 flex items-center">
                <Button
                  className="openSansLight text-white businessButton text-xs p-2 rounded"
                  text="Continue"
                  ariaLabel="Continue"
                  onClick={openModal}
                />
              </div>
            </div>
            <div className="mt-5">
              <UploadComponent onFileChange={handleFileChange} />
            </div>
          </div>
        </div>
      </Modal>

      <Modal isOpen={isNINModalOpen} onClose={closeNINModal}>
        <div className="flex">
          <div className="w-3/12">
            <div className="w-full">
              <Image
                src="/images/nimc.svg"
                alt="CAC Image"
                width="100"
                height="100"
                priority
              />
            </div>
          </div>
          <div className="w-3/4">
            <h3 className="openSansBold text-lg">Enter Your NIN</h3>
            <p className="text-sm openSansLight mt-2">Enter the BVN of the Business Owner.</p>
            <div className="mt-5">
              <div className="relative mt-2 rounded-md shadow-sm">
                <input type="text" name="nin" id="nin" className="block w-full text-gray-900 placeholder:text-gray-400 rounded-md bg-[#F4F6F9] p-[0.3rem]" placeholder="" />
                <div className="absolute inset-y-0 right-0 flex items-center">
                  <Button
                    className="openSansLight text-white businessButton text-xs p-2 rounded"
                    text="Continue"
                    ariaLabel="Continue"
                    onClick={handleSubmit}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      <Modal isOpen={isSuccessModalOpen} onClose={closeSuccessModal}>
        <div className=" text-center">
          <h1 className=" openSansBold text-lg mb-3">Success</h1>
          <p className="text-sm openSansThin text-[#004262]">A Verification Email as been sent your email <br />
            (lagudatemitayo2019@gmail.com)
          </p>
          <Button
            className="w-4/5 text-center text-white mt-5 p-3 rounded sarepayBlue"
            text="Sign In"
            ariaLabel="Sign In Button"
            onClick={() => router.push("/onboarding/sign-in")}
          />
        </div>
      </Modal>
    </>
  );
};

export default JoinUsPage;
