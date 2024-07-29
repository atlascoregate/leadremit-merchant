import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WebPageTitle from "@/components/WebPageTitle";
import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/icon";
import Testimonials from "@/components/Testimonials";
import { partners } from ".";

const AboutUs = () => {
  return (
    <>
      <WebPageTitle title="Developers | Sarepay Merchant Portal" />
      <div className="Poppins-Regular">
        <Header />
        <section className="bg-[#F5F8FA] pt-36 py-16 flex justify-center">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-semibold md:leading-[60px] w-full md:w-[800px]">
              Use SarePay for unified payments
            </h1>
            <p className="pt-5 w-full md:w-[797px] py-3 leading-7">
              Our payment collection solution coupled with bank partnerships is
              personalized to provide your business with the most efficient
              payment solution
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
              src="/images/about-img.svg"
              width={420}
              height={420}
              alt="About Us"
            />
          </div>
          <div className="flex flex-col gap-5 pt-5 w-full md:w-[500px]">
            <h2 className="text-3xl Poppins-Semibold md:leading-[40px] text-center md:text-left">
              Supporting Small Businesses to Scale the Ladder
            </h2>
            <p className="text-sm font-medium text-[#1C192D] leading-7">
              Sarepay builds payment systems to help businesses across Africa
              grow - from new start-ups to freelancers and entrepreneurs.
            </p>
            <p className="text-sm font-medium text-[#1C192D] leading-7">
              As creators and commercial business owners, we are driven by the
              aspirations of extraordinary businesses and business owners across
              Africa who are pushing the limits and making waves.
            </p>
            <p className="text-sm font-medium text-[#1C192D] leading-7">
              Our fulfilment lies in supporting such businesses that are
              starting out to become successful while reaching for their zenith.
            </p>
          </div>
        </section>
        <section className="flex flex-col md:flex-row gap-8 justify-between items-center py-8 px-8 md:px-28 md:py-20">
          <div className=" w-full md:w-[608px]">
            <h2 className="text-3xl text-center md:text-left Poppins-Semibold text-[#141516]">
              Trusted by Companies and Partners
            </h2>
            <p className="text-[#141516] text-center md:text-left pt-3">
              We are trusted by SMEs and freelancers across the continent Here
              are some of the companies who have recommended our services{" "}
            </p>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-10">
            {partners.map((partner) => (
              <Image
                key={partner.id}
                src={partner.src}
                width={partner.width}
                height={partner.height}
                alt={partner.alt}
              />
            ))}
          </div>
        </section>
        <Testimonials />
        <Footer />
      </div>
    </>
  );
};

export default AboutUs;
