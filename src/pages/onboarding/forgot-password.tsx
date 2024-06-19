import React, { useState } from "react";
import FloatingLabelInput from "@/components/floating-input";
import Sidebar from "@/components/onboarding/sidebar";
import Button from "@/components/button";
import Link from "next/link";
import useAuthentication from "@/stores/useAuthentication";
import { useRouter } from "next/router";
import { notifyError, notifySuccess } from "@/util/utils";
import { useFormik } from "formik";
import * as Yup from 'yup';
import Loader from "@/components/loader";

const ForgotPassword: React.FC = () => {
  const router = useRouter();
  const { forgotPassword } = useAuthentication();
  const [isLoading, setIsLoading] = useState(false);


  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: Yup.object().shape({
      email: Yup.string()
        .email("Enter a valid email")
        .required("Email address is required!"),
    }),

    validateOnMount: true,

    onSubmit: async (values) => {
      handleSubmit(values);
    },
  });

  const handleSubmit = async (values: any) => {
    setIsLoading(true);
    const payload = {
      email: values.email,

    };
    try {
      const response = await forgotPassword(payload);
      notifySuccess(response.message);
      setIsLoading(false);
      localStorage.setItem("user-email", values.email);
      router.push({
        pathname: "/onboarding/otp",
        query: { source: "forgot-password" }
      });
    } catch (error) {
      notifyError((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex w-full">
      <Sidebar />
      <div className="w-full lg:w-1/2 md:w-1/2 p-4 lg:p-20 lg:py-10">
        <div className="flex w-full justify-end">
          <h6 className="interLight text-sm">
            Already have an account? <Link href="/onboarding/sign-in" className="span-font">Sign In</Link>
          </h6>
        </div>
        <div className="my-40">
          <h1 className="h1-font">Relax, we have you covered.</h1>
          <p className="forgot-e mt-1 mb-5">
            Provide your email address to reset the password.
          </p>
          <form onSubmit={formik.handleSubmit} className="my-auto">
            <FloatingLabelInput
              label="Email"
              id="email"
              type="text"
              htmlFor="email"
              formik={formik}
              {...formik.getFieldProps("email")}
            />
            <div className="flex justify-center">
              <Button
                className="!w-4/5 mt-5"
                text={isLoading ? <Loader /> : "Send password reset email"}
                ariaLabel="Reset Password Button"
                disabled={isLoading}
                primary
              />
            </div>
            <div className="mt-10">
              <p className="text-center rem-font">
                Remember account password?
                <Link href="/"><span className="rem-font-span"> Login</span></Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
