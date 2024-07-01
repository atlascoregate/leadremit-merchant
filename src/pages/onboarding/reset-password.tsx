import Input from "@/components/input";
import Sidebar from "@/components/onboarding/sidebar";
import Button from "@/components/button";
import Image from "next/image";
import useAuthentication from "@/stores/useAuthentication";
import { useRouter } from "next/router";
import { notifyError, notifySuccess } from "@/util/utils";
import { Form, Formik } from "formik";
import * as Yup from 'yup';
import WebPageTitle from "@/components/WebPageTitle";

const ResetPasswordPage: React.FC = () => {
  const router = useRouter();
  const { newPassword } = useAuthentication();

  const handleSubmit = async (values: any) => {
    const payload = {
      email: values.email,
      password: values.password,
      password_confirmation: values.password_confirmation,
    };
    try {
      const response = await newPassword(payload);
      notifySuccess(response.message)
      router.push({
        pathname: "/onboarding/sign-in",
      });
    } catch (error) {
      notifyError((error as Error).message)
    }
  };

  return (
    <div className="flex w-full">
      <WebPageTitle title="Reset Password | Sarepay Merchant Portal" />
      <Sidebar />
      <div className="w-full lg:w-1/2 md:w-1/2 p-4 lg:p-20 lg:py-10">
        <Formik
          initialValues={{
            email: "",
            password: "",
            password_confirmation: ""
          }}
          validationSchema={Yup.object({
            email: Yup.string().required(),
            password: Yup.string().required(),
            password_confirmation: Yup.string().required(),
          })}
          onSubmit={handleSubmit}
        >
          {({ values, errors }) => (
            <Form className="mt-40">
              <Input
                type="text"
                placeholder="input your email in here"
                name="email"
                label="Email"
                className="appInput"
              />
              <Input
                type="password"
                placeholder="input your password in here"
                name="password"
                label="Password"
                className="appInput"
                showpasswordtoggle
              />
              <Input
                type="password"
                placeholder="input your password in here"
                name="password_confirmation"
                label="Confirm Password"
                className="appInput"
                showpasswordtoggle
              />
              <div className="flex justify-center">
                <Button
                  className="!w-4/5 mt-5"
                  text="Reset Password"
                  ariaLabel="Reset Password Button"
                  primary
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
          <span className="ml-3  infoGrey text-xs">Your Info is safely secured</span>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;

