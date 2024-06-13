import React, { useState } from "react";
import Card from "@/components/Card";
import Button from "../button";
import Modal from "../modal";
import FloatingLabelInput from "../floating-input";
import { notifyError, notifySuccess } from "@/util/utils";
import Loader from "../loader";
import { useRouter } from "next/router";
import useAuthentication from "@/stores/useAuthentication";
import { useFormik } from "formik";
import * as Yup from "yup";

const SecurityTab = () => {
  const router = useRouter();
  const { newPassword } = useAuthentication();
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      password_confirmation: "",
    },
    validationSchema: Yup.object().shape({
      email: Yup.string()
        .email("Enter a valid email")
        .required("Email address is required!"),
      password: Yup.string().required("Password is required!"),
      password_confirmation: Yup.string().required("Password is required!"),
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
      password: values.password,
      password_confirmation: values.password_confirmation
    };
    try {
      const response = await newPassword(payload);
      notifySuccess(response.message);
      setIsLoading(false);
      closeModal()
    } catch (error) {
      notifyError((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };
  return <div>
    <Card className="w-[477px] !rounded-xl">
      <h6>Password</h6>
      <p>We’ll send instruction to your email to change your password</p>
      <Button
        text="Change Password"
        ariaLabel="Change Password Button"
        onClick={openModal}
        small
        primary
      />
    </Card>
    <Modal isOpen={isModalOpen} onClose={closeModal}>
      <div className="mt-5">
        <h6>Change Password</h6>
        <p>We’ll send instruction to your email to change your password</p>
        <form onSubmit={formik.handleSubmit} className="my-auto">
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
            label="New Password"
            id="password_confirmation"
            type="password"
            htmlFor="password_confirmation"
            formik={formik}
            {...formik.getFieldProps("password_confirmation")}
          />
          <p className="forgot-font text-end cursor-pointer" onClick={() => router.push("/onboarding/forgot-password")}>Forgot Password?</p>
          <div className="flex justify-center">
            <Button
              className="!w-4/5 mt-5"
              text={isLoading ? <Loader /> : "Sign In"}
              ariaLabel="Sign In Button"
              disabled={isLoading}
              primary
            />
          </div>
        </form>
      </div>
    </Modal>
  </div>;
};

export default SecurityTab;
