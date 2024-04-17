import { useState } from "react";
import Input from "@/components/input";
import Sidebar from "@/components/onboarding/sidebar";
import Button from "@/components/button";
import Image from "next/image";
import useAuthentication from "@/stores/useAuthentication";
import { useRouter } from "next/router";
import { toast } from 'sonner';


const ResetPasswordPage: React.FC = () => {
  const router = useRouter();
  const { resetPassword, resetPasswordLoading } = useAuthentication();

  const [user, setUser] = useState({
    email: "",
    password: "",
    password_confirmation:"",
  });

  const handleChange = async (e: any) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!user.email || !user.password || !user.password_confirmation) {
      toast.error("Email and password are required.");
      return;
    }
    const payload = {
      email: user.email,
      password: user.password,
    };
    try {
      const response = await resetPassword(payload);
        router.push({
          pathname: "/onboarding/otp",
          query: { source: "reset-password" }
        });
    } catch (error) {
      console.error("Network Error:", error);
    }
  };

  return (
    <div className="flex w-full">
      <Sidebar />
      <div className="w-full lg:w-1/2 md:w-1/2 p-4 lg:p-20 lg:py-10">
        <form className="mt-40">
          <Input
            type="text"
            placeholder="input your email in here"
            value={user.email}
            onChange={handleChange}
            name="email"
            label="Email"
            className="appInput"
          />
          <Input
            type="password"
            placeholder="input your password in here"
            value={user.password}
            onChange={handleChange}
            name="password"
            label="Password"
            className="appInput"
            showPasswordToggle
          />
            <Input
            type="password"
            placeholder="input your password in here"
            value={user.password_confirmation}
            onChange={handleChange}
            name="password_confirmation"
            label="Confirm Password"
            className="appInput"
            showPasswordToggle
          />
       
          <div className="flex justify-center">
            <Button
              className="w-4/5 text-center text-white mt-5 p-3 rounded sarepayBlue"
              text="Reset Password"
              ariaLabel="Reset Password Button"
              disabled={resetPasswordLoading}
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

export default ResetPasswordPage;

