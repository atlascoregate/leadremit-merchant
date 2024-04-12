import { useState } from "react";
import Input from "@/components/input";
import Sidebar from "@/components/onboarding/sidebar";
import Button from "@/components/button";
import Image from "next/image";
import useAuthentication from "@/stores/useAuthentication";
import { useRouter } from "next/router";
import { toast } from 'sonner';
import Link from "next/link";


const SignInPage: React.FC = () => {
  const router = useRouter();
  const { signIn, signInLoading } = useAuthentication();
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleChange = async (e:any) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };


  const handleSubmit = async (e:any) => {
    e.preventDefault();
 
      const payload = {
        email: user.email,
        password: user.password,
      };
      signIn(payload, () =>
      router.push("/dashboard")
      );
  
  };

  return (
    <div className="flex w-full">
      <Sidebar />
      <div className="w-full lg:w-1/2 md:w-1/2 p-4 lg:p-20 lg:py-10">
        <div className="flex w-full justify-end">
          <h6 className="interLight text-sm">
            Don’t have an account? <span className="span-font">Sign Up</span>
          </h6>
        </div>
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
      <Link href="/onboarding/forgot-password" className="mt-5 flex justify-end forgot-font" >
            Forgot Password?
          </Link>
          <div className="flex justify-center">
            <Button
              className="w-4/5 text-center text-white mt-5 p-3 rounded sarepayBlue"
              text="Sign In"
              ariaLabel="Sign In Button"
              disabled={signInLoading}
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

export default SignInPage;

