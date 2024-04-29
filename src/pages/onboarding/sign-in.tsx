import Sidebar from "@/components/onboarding/sidebar";
import Button from "@/components/button";
import Image from "next/image";
import useAuthentication from "@/stores/useAuthentication";
import { useRouter } from "next/router";
import Link from "next/link";
import Notify from "@/util/notify";
import { Form, Formik } from 'formik';
import * as Yup from 'yup';
import Input from "@/components/input";


const SignInPage: React.FC = () => {
  const router = useRouter();
  const { signIn, signInLoading } = useAuthentication();

  const handleSubmit = async (values: any) => {
    const payload = {
      email: values.email,
      password: values.password,
    };
    try {
      const response = await signIn(payload);
      Notify.success(response.message);
      localStorage.setItem('user-email', values.email);
      router.push({
        pathname: "/onboarding/otp",
        query: { source: "sign-in" }
      });
    } catch (error) {
      Notify.error((error as Error).message)
    }
  };

  return (
    <div className="flex w-full">
      <Sidebar />
      <div className="w-full lg:w-1/2 md:w-1/2 p-4 lg:p-20 lg:py-10">
        <div className="flex w-full justify-end">
          <h6 className="interLight text-sm">
            Don’t have an account?   <Link href="/onboarding/join-us" className="span-font">Sign Up</Link>
          </h6>
        </div>
        <Formik
          initialValues={{
            email: "",
            password: "",
          }}
          validationSchema={Yup.object({
            email: Yup.string().required(),
            password: Yup.string()
            .required('Password is required')
            .matches(/[A-Z]/, 'Password must contain at least one capital letter')
            .matches(/@/, 'Password must contain @ symbol'),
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
              />
              <Input
                type="password"
                placeholder="input your password in here"
                name="password"
                label="Password"
                showpasswordtoggle
              />
              <div className="flex justify-end ">
                <Link href="/onboarding/forgot-password" className="mt-5 forgot-font" >
                  Forgot Password?
                </Link>
              </div>
              <div className="flex justify-center">
                <Button
                  className="w-4/5 text-center text-white mt-5 p-3 rounded sarepayBlue"
                  text="Sign In"
                  ariaLabel="Sign In Button"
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
  );
};

export default SignInPage;

