import { useRouter } from "next/router";
import Input from "@/components/input";
import Sidebar from "@/components/onboarding/sidebar";
import Image from "next/image";
import Link from "next/link";
import useAuthentication from "@/stores/useAuthentication";
import Button from "@/components/button";
import { notifyError } from "@/util/utils";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import Modal from "@/components/modal";
import FloatingLabelInput from "@/components/floating-input";
import { useFormik } from "formik";

const RegisterPage: React.FC = () => {
  const router = useRouter();
  const { business } = router.query;
  const { signUp } = useAuthentication();
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const openSuccessModal = () => setIsSuccessModalOpen(true);
  const closeSuccessModal = () => setIsSuccessModalOpen(false);
  const userEmail =
    typeof window !== "undefined" ? localStorage.getItem("user-email") : "";

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      bvn: "",
      registration_number: "",
      password: "",
      password_confirmation: "",
      agree_to_terms: "",
    },
    validationSchema: Yup.object().shape({
      firstName: Yup.string().required("First name is required!"),
      lastName: Yup.string().required("Last name is required!"),
      email: Yup.string()
        .email("Enter a valid email")
        .required("Email address is required!"),

      registration_number: Yup.string().required(
        "Registration number is required!"
      ),
      phone: Yup.string()
        .min(11, "Phone Number must contain exactly 11 digits")
        .required("Phone number is required!"),
      bvn: Yup.string()
        .min(11, "BVN must contain exactly 11 digits")
        .required("BVN is required!"),
      password: Yup.string()
        .required("Password is required!")
        .matches(
          /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
          "Password must have at least: 1 upper case, 1 digit, 1 special character and minimum eight characters"
        ),
      confirmPassword: Yup.string()
        .required("Re-enter your password!")
        .oneOf([Yup.ref("newPassword"), ""], "Passwords don't match."),
    }),

    validateOnMount: true,

    onSubmit: async (values) => {
      handleSubmit(values);
    },
  });

  const handleSubmit = async (values: any) => {
    const payload = {
      lastname: values.lastName,
      firstname: values.firstName,
      email: values.email,
      phone: values.phone,
      bvn: values.bvn,
      business_type: business,
      registration_number: values.registration_number,
      password: values.password,
      password_confirmation: values.password_confirmation,
      agree_to_terms: true,
    };
    try {
      const response = await signUp(payload);
      setIsSuccessModalOpen(true);
    } catch (error) {
      notifyError((error as Error).message);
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
            <div className="flex cursor-pointer" onClick={navigateBack}>
              <Image
                src="/images/arrow-back.svg"
                className="cursor-pointer pb-10"
                width={20}
                height={20}
                alt="back icon"
              />
              <span className="ml-2 infoGrey openSansLight">Back</span>
            </div>
            <Link href="/onboarding/sign-in">
              <h6 className="interLight text-sm">
                Already have an account?{" "}
                <span className="span-font">Sign In</span>
              </h6>
            </Link>
          </div>
          {/* <Formik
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
              agree_to_terms: "",
            }}
            validationSchema={Yup.object({
              lastname: Yup.string().required(),
              firstname: Yup.string().required(),
              email: Yup.string().required(),
              registration_number: Yup.string().required(),
              phone: Yup.string()
                .matches(
                  /^\d{11}$/,
                  "Phone Number must contain exactly 11 digits"
                )
                .required("This field is required"),
              bvn: Yup.string()
                .matches(/^\d{11}$/, "BVN must contain exactly 11 digits")
                .required("This field is required"),
              password: Yup.string()
                .required("Password is required")
                .matches(
                  /[A-Z]/,
                  "Password must contain at least one capital letter"
                )
                .matches(/[^A-Za-z0-9]/, "Password must contain a symbol")
                .matches(/\d/, "Password must contain at least one number"),
              password_confirmation: Yup.string()
                .required("Password is required")
                .matches(
                  /[A-Z]/,
                  "Password must contain at least one capital letter"
                )
                // .matches(/@/, 'Password must contain @ symbol')
                .matches(/\d/, "Password must contain at least one number"),
            })}
            onSubmit={handleSubmit}
          >
            {({ values, errors }) => ( */}
          <form className="mt-20" onSubmit={formik.handleSubmit}>
            <h1 className="h1-font">Register Individual Account!</h1>
            <p className="otp-e mt-1">
              For the purpose of industry regulation, your details are required.
            </p>
            {/* <div className="flex flex-wrap mt-5">
              <div className="w-full flex justify-between">
                <div className="w-[48%]">
                  <FloatingLabelInput
                    label="First name"
                    id="firstName"
                    type="text"
                    htmlFor="firstName"
                    formik={formik}
                    {...formik.getFieldProps("firstName")}
                  />
                </div>
                <div className="w-[48%]">
                  <FloatingLabelInput
                    label="Last name"
                    id="lastName"
                    type="text"
                    htmlFor="lastName"
                    formik={formik}
                    {...formik.getFieldProps("lastName")}
                  />
                </div>
              </div>
              <FloatingLabelInput
                label="Email address"
                id="email"
                type="text"
                htmlFor="email"
                formik={formik}
                {...formik.getFieldProps("email")}
              />
              <FloatingLabelInput
                label="Phone number"
                id="phone"
                type="text"
                htmlFor="phone"
                formik={formik}
                {...formik.getFieldProps("phone")}
              />
              <FloatingLabelInput
                label="Bank verification number"
                id="bvn"
                type="text"
                htmlFor="bvn"
                formik={formik}
                {...formik.getFieldProps("bvn")}
              />
              {business === "registered" ? (
                <FloatingLabelInput
                  label="Registration number"
                  id="regNo"
                  type="text"
                  htmlFor="regNo"
                  formik={formik}
                  {...formik.getFieldProps("regNo")}
                />
              ) : null}
              <FloatingLabelInput
                label="Password"
                id="password"
                type="password"
                htmlFor="password"
                formik={formik}
                {...formik.getFieldProps("password")}
              />
              <FloatingLabelInput
                label="Confirm password"
                id="confirmPassword"
                type="password"
                htmlFor="confirmPassword"
                formik={formik}
                {...formik.getFieldProps("confirmPassword")}
              />
            </div> */}

            <div className="mt-5">
              <div className="grid grid-cols-2 gap-5">
                <FloatingLabelInput
                  label="First name"
                  id="firstName"
                  type="text"
                  htmlFor="firstName"
                  formik={formik}
                  {...formik.getFieldProps("firstName")}
                />

                <FloatingLabelInput
                  label="Last name"
                  id="lastName"
                  type="text"
                  htmlFor="lastName"
                  formik={formik}
                  {...formik.getFieldProps("lastName")}
                />
              </div>

              <div className="grid grid-cols-2 gap-5">
                <FloatingLabelInput
                  label="Email address"
                  id="email"
                  type="text"
                  htmlFor="email"
                  formik={formik}
                  {...formik.getFieldProps("email")}
                />
                <FloatingLabelInput
                  label="Phone number"
                  id="phone"
                  type="text"
                  htmlFor="phone"
                  formik={formik}
                  {...formik.getFieldProps("phone")}
                />
              </div>

              <FloatingLabelInput
                label="Bank verification number"
                id="bvn"
                type="text"
                htmlFor="bvn"
                formik={formik}
                {...formik.getFieldProps("bvn")}
              />
              {business === "registered" && (
                <FloatingLabelInput
                  label="Registration number"
                  id="regNo"
                  type="text"
                  htmlFor="regNo"
                  formik={formik}
                  {...formik.getFieldProps("regNo")}
                />
              )}

              <FloatingLabelInput
                label="Password"
                id="password"
                type="password"
                htmlFor="password"
                formik={formik}
                {...formik.getFieldProps("password")}
              />
              <FloatingLabelInput
                label="Confirm password"
                id="confirmPassword"
                type="password"
                htmlFor="confirmPassword"
                formik={formik}
                {...formik.getFieldProps("confirmPassword")}
              />
            </div>

            <div className="flex justify-center">
              <Button
                className="!w-4/5 mt-10"
                text="Sign Up"
                primary
                ariaLabel="Sign Up Button"
              />
            </div>
          </form>
          {/* // )} */}
          {/* </Formik> */}

          <div className="flex justify-center mt-5">
            <Image
              src={"/images/lock.svg"}
              alt={"locked"}
              width={10}
              height={24}
              priority
            />
            <span className="ml-3 interLight infoGrey text-xs">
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
            className="!w-4/5 mt-5"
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
