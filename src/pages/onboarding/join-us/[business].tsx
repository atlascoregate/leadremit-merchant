import { useRouter } from "next/router";
import Input from "@/components/input";
import Sidebar from "@/components/onboarding/sidebar";
import Image from "next/image";
import Link from "next/link";
import useAuthentication from "@/stores/useAuthentication";
import Button from "@/components/button";
import Notify from "@/util/notify";
import { Form, Formik } from "formik";
import * as Yup from 'yup';
import { useState } from "react";
import Modal from "@/components/modal";

const RegisterPage: React.FC = () => {
  const router = useRouter();
  const { business } = router.query;
  const { signUp } = useAuthentication();
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const openSuccessModal = () => setIsSuccessModalOpen(true);
  const closeSuccessModal = () => setIsSuccessModalOpen(false);
  const userEmail = typeof window !== 'undefined' ? localStorage.getItem('user-email') : '';


  const handleSubmit = async (values: any) => {
    const payload = {
      lastname: values.lastname,
      firstname: values.firstname,
      email: values.email,
      phone: values.phone,
      bvn: values.bvn,
      business_type: business,
      registration_number: values.registration_number,
      password: values.password,
      password_confirmation: values.password_confirmation,
      agree_to_terms: true
    };
    try {
      const response = await signUp(payload);
      setIsSuccessModalOpen(true)
    } catch (error) {
      Notify.error((error as Error).message)
    }
  };

  const navigateBack = () => {
    router.back();
  };

  return (
    <>
      <div className="flex w-full">
        <Sidebar />
        <div className="w-full lg:w-1/2 md:w-1/2 p-4 lg:p-20 lg:py-10 h-screen overflow-scroll">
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
                Already have an account? <span className="span-font">Sign In</span>
              </h6>
            </Link>
          </div>
          <Formik
            initialValues={{
              lastname: "",
              firstname: "",
              email: "",
              phone: "",
              bvn: "",
              business_type: "",
              registration_number: "",
              password: "",
              password_confirmation: "",
              agree_to_terms: ""
            }}
            validationSchema={Yup.object({
              lastname: Yup.string().required(),
              firstname: Yup.string().required(),
              email: Yup.string().required(),
              registration_number: Yup.string().required(),
              phone: Yup.string()
                .matches(/^\d{11}$/, 'Phone Number must contain exactly 11 digits')
                .required('This field is required'),
              bvn: Yup.string()
                .matches(/^\d{11}$/, 'BVN must contain exactly 11 digits')
                .required('This field is required'),
              password: Yup.string()
                .required('Password is required')
                .matches(/[A-Z]/, 'Password must contain at least one capital letter')
                .matches(/[^A-Za-z0-9]/, 'Password must contain a symbol')
                .matches(/\d/, 'Password must contain at least one number'),
              password_confirmation: Yup.string()
                .required('Password is required')
                .matches(/[A-Z]/, 'Password must contain at least one capital letter')
                .matches(/@/, 'Password must contain @ symbol')
                .matches(/\d/, 'Password must contain at least one number'),
            })}
            onSubmit={handleSubmit}
          >
            {({ values, errors }) => (
              <Form className="mt-20">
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
                        label="Last Name"
                        className="appInput"
                      />
                    </div>
                    <div className="w-[48%]">
                      <Input
                        name="firstname"
                        type="text"
                        placeholder=""
                        label="First Name"
                      />
                    </div>
                  </div>
                  <Input
                    name="email"
                    type="email"
                    placeholder=""
                    label="Email"
                  />
                  <Input
                    name="phone"
                    type="text"
                    placeholder=""
                    label="Phone Number"
                  />
                  <Input
                    name="bvn"
                    type="text"
                    placeholder=""
                    label="BVN"
                  />
                  {
                    business === "registered" ? <Input
                      name="registration_number"
                      type="text"
                      placeholder=""
                      label="Registration Number"
                    /> : null
                  }
                  <Input
                    name="password"
                    type="password"
                    placeholder="input your password here"
                    label="Password"
                    showpasswordtoggle
                  />
                  <Input
                    name="password_confirmation"
                    type="password"
                    placeholder="input your password here"
                    label="Password"
                    showpasswordtoggle
                  />
                </div>
                <div className="flex justify-center">
                  <Button
                    className="w-4/5 text-center text-white mt-5 p-3 rounded sarepayBlue cursor-pointer"
                    text="Sign Up"
                    ariaLabel="Sign Up Button"
                  />
                </div>
              </Form>
            )}
          </Formik>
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
      <Modal isOpen={isSuccessModalOpen} onClose={closeSuccessModal}>
        <div className=" text-center">
          <h1 className=" openSansBold text-lg mb-3">Success</h1>
          <p className="text-sm openSansThin text-[#004262]">A Verification Email as been sent your email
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

export default RegisterPage;
