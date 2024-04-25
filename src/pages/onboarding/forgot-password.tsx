import React, { useState } from "react";
import Input from "@/components/input";
import Sidebar from "@/components/onboarding/sidebar";
import Button from "@/components/button";
import Link from "next/link";
import useAuthentication from "@/stores/useAuthentication";
import { useRouter } from "next/router";
import Notify from "@/util/notify";
import { Form, Formik } from "formik";
import * as Yup from 'yup';


const ForgotPassword: React.FC = () => {
  const router = useRouter();
  const { forgotPassword } = useAuthentication();

  const handleSubmit = async (values: any) => {
    const payload = {
      email: values.email,
    };
    try {
      const response = await forgotPassword(payload);
      Notify.success("Please provide the OTP sent to your email address");
      router.push({
        pathname: "/onboarding/otp",
        query: { source: "forgot-password" }
      });
    } catch (error) {
      Notify.error((error as Error).message);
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
        <Formik
          initialValues={{
            email: "",
          }}
          validationSchema={Yup.object({
            email: Yup.string().required(),
          })}
          onSubmit={handleSubmit}
        >
          {({ values, errors }) => (
            <Form className="mt-40">
              <h1 className="h1-font">Relax, we have you covered.</h1>
              <p className="forgot-e mt-1">
                Provide your email address to reset the password.
              </p>
              <div className="mt-5">
                <Input
                  name="email"
                  type="text"
                  className="appInput"
                  placeholder="Input your email in here"
                  label="Email"
                />
              </div>
              <div className="flex justify-center mt-5">
                <Button
                  className="w-full text-center text-white mt-5 p-3 rounded sarepayBlue"
                  text="Send password reset email"
                  ariaLabel="Send password reset email"
                />
              </div>
            </Form>
          )}
        </Formik>
        <div className="mt-5">
          <p className="text-center rem-font mt-5">
            Remember account password?
            <Link href="/"><span className="rem-font-span"> Login</span></Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
