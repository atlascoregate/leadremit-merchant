import Sidebar from "@/components/onboarding/sidebar";
import Button from "@/components/button";
import Image from "next/image";
import useAuthentication from "@/stores/useAuthentication";
import { useRouter } from "next/router";
import Link from "next/link";
import * as Yup from "yup";
import { capitalizeFirstLetter, notifyError } from "@/util/utils";
import { useFormik } from "formik";
import { useState } from "react";
import FloatingLabelInput from "@/components/floating-input";
import Loader from "@/components/loader";
import Modal from "@/components/modal";

const RegisterPage: React.FC = () => {
  const router = useRouter();
  const { signUp } = useAuthentication();
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const openSuccessModal = () => setIsSuccessModalOpen(true);
  const closeSuccessModal = () => setIsSuccessModalOpen(false);
  const { business } = router.query;

  const capitalizedBusiness = typeof business === 'string' 
    ? capitalizeFirstLetter(business) 
    : (Array.isArray(business) && business.length > 0 
      ? capitalizeFirstLetter(business[0]) 
      : '');

  const formik = useFormik({
    initialValues: {
      firstname: "",
      lastname: "",
      email: "",
      phone: "",
      bvn: "",
      registration_number: "",
      password: "",
      password_confirmation: "",
      business_name: "",
    },
    validationSchema: Yup.object().shape({
      firstname: Yup.string().required("First Name is required!"),
      lastname: Yup.string().required("Last Name is required!"),
      phone: Yup.string().required("Phone is required!"),
      bvn: Yup.string().required("BVN is required!"),
      registration_number: Yup.string().required("Registration Number is required!"),
      email: Yup.string()
        .email("Enter a valid email")
        .required("Email address is required!"),
      password: Yup.string().required("Password is required!"),
      password_confirmation: Yup.string().required("Password Confirmation is required!"),
      business_name: Yup.string().required("Business Name is required!"),
    }),

    validateOnMount: true,

    onSubmit: async (values) => {
      handleSubmit(values);
    },
  });

  const handleSubmit = async (values: any) => {
    setIsLoading(true);
    const payload = {
      business_type: business,
      business_name: values.business_name,
      firstname: values.firstname,
      lastname: values.lastname,
      phone: values.phone,
      bvn: values.bvn,
      registration_number: values.registration_number,
      email: values.email,
      password: values.password,
      password_confirmation: values.password_confirmation,
      agree_to_terms: true,
    };
    try {
      const response = await signUp(payload);
      setIsSuccessModalOpen(true);
    } catch (error) {
      notifyError((error as Error).message);
    } finally {
      setIsLoading(false);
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
            <div className="flex" onClick={navigateBack}>
              <Image
                src="/images/black-back-arrow.svg"
                className="cursor-pointer"
                width={15}
                height={5}
                onClick={() => router.back()}
                alt="Back Icon"
              />
              <span className="ml-1 font-light">Back</span>
            </div>
            <Link href="/onboarding/sign-in">
              <h6 className="font-light text-sm">
                Already have an account?
                <span className="font-bold ml-1 sarepayPrimary">Sign In</span>
              </h6>
            </Link>
          </div>
          <form onSubmit={formik.handleSubmit} className="mt-10">
            <h1 className="text-2xl font-bold">Register {capitalizedBusiness} Account!</h1>
            <p className="font-light mt-1 mb-5">
              For the purpose of industry regulation, your details are required.
            </p>
            <div className="grid grid-cols-2 gap-5 mt-10">
              <FloatingLabelInput
                label="Business Name"
                id="business_name"
                type="text"
                htmlFor="business_name"
                formik={formik}
                {...formik.getFieldProps("business_name")}
              />
              <FloatingLabelInput
                label="First Name"
                id="firstname"
                type="text"
                htmlFor="firstname"
                formik={formik}
                {...formik.getFieldProps("firstname")}
              />
            </div>
            <div className="grid grid-cols-2 gap-5">
              <FloatingLabelInput
                label="Last Name"
                id="lastname"
                type="text"
                htmlFor="lastname"
                formik={formik}
                {...formik.getFieldProps("lastname")}
              />
              <FloatingLabelInput
                label="Phone"
                id="phone"
                type="text"
                htmlFor="phone"
                formik={formik}
                {...formik.getFieldProps("phone")}
              />
            </div>
            <FloatingLabelInput
              label="BVN"
              id="bvn"
              type="text"
              htmlFor="bvn"
              formik={formik}
              {...formik.getFieldProps("bvn")}
            />
            <FloatingLabelInput
              label="Registration Number"
              id="registration_number"
              type="text"
              htmlFor="registration_number"
              formik={formik}
              {...formik.getFieldProps("registration_number")}
            />
            <FloatingLabelInput
              label="Email Address"
              id="email"
              type="text"
              htmlFor="email"
              formik={formik}
              {...formik.getFieldProps("email")}
            />
            <FloatingLabelInput
              label="Password"
              id="password"
              type="password"
              htmlFor="password"
              formik={formik}
              {...formik.getFieldProps("password")}
            />
            <FloatingLabelInput
              label="Password Confirmation"
              id="password_confirmation"
              type="password"
              htmlFor="password_confirmation"
              formik={formik}
              {...formik.getFieldProps("password_confirmation")}
            />
            <div className="flex justify-center">
              <Button
                className="w-full"
                text={isLoading ? <Loader /> : "Sign Up"}
                ariaLabel="Sign Up Button"
                disabled={isLoading}
                primary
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
            <span className="ml-3  infoGrey text-xs">
              Your Info is safely secured
            </span>
          </div>
        </div>
      </div>
      <Modal isOpen={isSuccessModalOpen} onClose={closeSuccessModal}>
        <div className=" text-center">
          <h1 className=" openSansBold text-lg mb-3">Success</h1>
          <p className="text-sm openSansThin text-[#004262]">
            A Verification Email as been sent your email
          </p>
          <Button
            className="w-full"
            text="Sign In"
            ariaLabel="Sign In Button"
            primary
            onClick={() => router.push("/onboarding/sign-in")}
          />
        </div>
      </Modal>
    </>
  );
};

export default RegisterPage;
