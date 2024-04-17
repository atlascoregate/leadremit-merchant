import React, { useState, useRef } from "react";
import { useRouter } from "next/router";
import Input from "@/components/input";
import Sidebar from "@/components/onboarding/sidebar";
import Image from "next/image";
import Checkbox from "@/components/checkbox";
import Link from "next/link";
import useAuthentication from "@/stores/useAuthentication";
import ReCAPTCHA from "react-google-recaptcha";
import Button from "@/components/button";
import { toast } from "sonner";


const RegisterPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const { signUp, signUpLoading } = useAuthentication();
  const [isCheckedConsent, setIsCheckedConsent] = useState<boolean>(false);
  const recaptchaRef = React.useRef();


  const [user, setUser] = useState({
    lastname: "",
    firstname: "",
    email: "",
    phone: "",
    bvn: "",
    business_type: "",
    password: "",
    password_confirmation: "",
    agree_to_terms: ""
  });

  const handleChange = async (e: any) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleCheckboxConsentChange = (checked: boolean) => {
    setIsCheckedConsent(checked);
  };

  const handleSubmit = async (e: any) => {

    e.preventDefault();
    if (user.phone.length || user.bvn.length !== 8) {
      
      toast.error("Email and password are required.");
      return;
    }
    const jsonString = JSON.stringify(user);
    sessionStorage.setItem('userData', jsonString);
    router.push("/onboarding/sign-up/business");
   
  };
  const navigateBack = () => {
    router.back();
  };
  const navigateJoinUs = () => {
    router.push("/onboarding/sign-up/business");
  };

  return (
    <div className="flex w-full">
      <Sidebar />
      <div className="w-full lg:w-1/2 md:w-1/2 p-4 lg:p-20 lg:py-10">
        <div className="flex w-full justify-between">
          <div className="flex items-center cursor-pointer" onClick={navigateBack}>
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
          <Link href="/onboarding/sign-in">
            <h6 className="interLight text-sm">
              Alread have an account? <span className="span-font">Sign In</span>
            </h6>
          </Link>
        </div>
        <form className="mt-10">
          <h1 className="h1-font">Register Individual Account!</h1>
          <p className="otp-e mt-1">
            For the purpose of industry regulation, your details are required.
          </p>

          <div className="flex flex-wrap mt-5">
            <div className="w-full flex justify-between">
              <div className="w-[48%]">
                <Input
                  name="lastname"
                  type="text"
                  placeholder=""
                  value={user.lastname}
                  onChange={handleChange}
                  label="Last Name"
                  className="appInput"
                />
              </div>
              <div className="w-[48%]">
                <Input
                  name="firstname"
                  type="text"
                  placeholder=""
                  value={user.firstname}
                  onChange={handleChange}
                  label="First Name"
                  className="appInput"
                />
              </div>
            </div>

            <Input
              name="email"
              type="email"
              placeholder=""
              value={user.email}
              onChange={handleChange}
              label="Email"
              className="appInput w-full"
            />

            <Input
              name="phone"
              type="number"
              placeholder=""
              value={user.phone}
              onChange={handleChange}
              label="Phone Number"
              className="appInput w-full"
            />

            <Input
              name="bvn"
              type="text"
              placeholder=""
              value={user.bvn}
              onChange={handleChange}
              label="BVN"
              className="appInput w-full"
            />
            <Input
              name="password"
              type="password"
              placeholder="input your password here"
              value={user.password}
              onChange={handleChange}
              label="Password"
              className="appInput w-full"
              showPasswordToggle
            />
            <Input
              name="password_confirmation"
              type="password"
              placeholder="input your password here"
              value={user.password_confirmation}
              onChange={handleChange}
              label="Password"
              className="appInput w-full"
              showPasswordToggle
            />
          </div>
          {/* <ReCAPTCHA
            sitekey="Your client site key"
            onChange={handleSubmit}
          />
          <Checkbox
            label="I consent to the collection and processing of my personal data in line with data regulations as described in the"
            span="Sarepay Privacy Policy"
            checked={isCheckedConsent}
            onChange={handleCheckboxConsentChange}
            className="openSansRegular text-sm"
            spanClassName="privacySpan"
          /> */}
          <div className="flex justify-center">
            <Button
              className="w-4/5 text-center text-white mt-5 p-3 rounded sarepayBlue cursor"
              text="Sign Up"
              ariaLabel="Sign Up Button"
              disabled={user.phone.length || user.bvn.length !== 8}
              onClick={handleSubmit}
            />
          </div>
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

export default RegisterPage;
