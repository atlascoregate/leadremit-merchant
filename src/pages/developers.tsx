import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WebPageTitle from "@/components/WebPageTitle";
import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/icon";
import Testimonials from "@/components/Testimonials";
const Developers = () => {
  return (
    <>
      <WebPageTitle title="Developers | Sarepay Merchant Portal" />
      <div className="Poppins-Regular">
        <Header />
        <section className="bg-[#F5F8FA] pt-36 py-16 flex justify-center">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-semibold md:leading-[60px] w-full md:w-[999px]">
              A complete API suite to build amazing payments experiences
            </h1>
            <p className="pt-5">
              SarePay is literally the fastest way to integrate payments into
              your project.
            </p>
            <Link href="/onboarding/join-us">
              <button className="bg-primary h-[45px] mt-5 text-white rounded-lg text-sm cursor-pointer px-10">
                Create an Account
              </button>
            </Link>
          </div>
        </section>

        <section className="flex flex-col md:flex-row items-start justify-center gap-14 py-20 px-14 xl:px-4">
          <div>
            <Image
              src="/images/api.svg"
              width={444}
              height={410}
              alt="API integration"
            />
          </div>

          <div className="flex flex-col gap-5 pt-5 w-full md:w-[487px]">
            <h2 className="text-3xl Poppins-Semibold leading-[40px] text-center md:text-left">
              Build custom payments experiences with well- documented APIs
            </h2>
            <p className="text-sm font-medium leading-7">
              Developers love our thorough, well-documented APIs that let you to
              build everything from simple weekend projects, to complex
              financial products serving hundreds of thousands of customers. If
              you can imagine it, you can build it with Sarepay.
            </p>
          </div>
        </section>

        <section className="bg-primary flex flex-col md:flex-row items-center justify-around py-10 px-3">
          <div className="text-white">
            <p>Try Sarepay Now!</p>
            <p className="text-xl Poppins-Semibold mt-2">
              Start accepting payments in just 10 minute
            </p>
          </div>

          <Link href="/onboarding/join-us">
            <button className="border border-white hover:bg-white hover:text-primary h-[45px] mt-5 text-white rounded-lg text-sm cursor-pointer px-10">
              Get Started
            </button>
          </Link>
        </section>
        <Testimonials />
        <Footer />
      </div>
    </>
  );
};

export default Developers;
