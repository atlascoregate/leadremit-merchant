import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WebPageTitle from "@/components/WebPageTitle";
import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/icon";
import Testimonials from "@/components/Testimonials";
import { partners } from ".";

const certifications = [
  {
    id: 1,
    logo: "pcidss",
    title: "Payment Card Industry Certified",
    company: "PCI DSS",
  },
  {
    id: 2,
    logo: "iso1",
    title: "Management System",
    company: "ISO 27001",
  },
  {
    id: 3,
    logo: "switching",
    title: "Switching License ",
    company: "-Uniswitch",
  },
  {
    id: 4,
    logo: "iso2",
    title: "Management System",
    company: "ISO 27002",
  },
  {
    id: 5,
    logo: "ndpb",
    title: "Nigeria Data Protection Bureau",
    company: "ISO 27002",
  },
  {
    id: 6,
    logo: "switching",
    title: "MFB License",
    company: "Mozfin MFB",
  },
];
const Security = () => {
  return (
    <>
      <WebPageTitle title="Developers | Sarepay Merchant Portal" />
      <div className="Poppins-Regular">
        <Header />

        <section className="flex flex-col md:flex-row bg-[#F5F8FA] px-3 pt-28 py-14 justify-center items-center gap-10">
          <div className="text-center md:text-left">
            <h1 className="text-2xl md:text-5xl font-semibold">
              Top-notch Security
            </h1>
            <p className="w-full md:w-[577px] md:leading-7 pt-5">
              At Uniswitch, we take the security and privacy of our customers
              very seriously. We understand the importance of safeguarding your
              data and ensuring a secure environment for your online activities.
              This page outlines our commitment to security and the measures we
              take to protect your information.
            </p>
          </div>

          <div>
            <Image
              src="/images/security.svg"
              width={542}
              height={540}
              alt="API integration"
            />
          </div>
        </section>

        <section className="my-20 flex flex-col justify-center items-center">
          <h1 className="font-semibold text-3xl text-center md:text-left">
            Our Compliance Certifications
          </h1>
          <div className="flex flex-col md:grid md:grid-cols-3 justify-center items-center gap-10 mt-12 px-4">
            {certifications.map((certification) => (
              <div
                key={certification.id}
                className="bg-white shadow-md p-2 rounded-lg flex flex-col items-center cursor-pointer h-[200px]"
              >
                <Icon name={certification.logo} />
                <p className="text-[#151413] Poppins-Semibold py-3 text-sm">
                  {certification.title}
                </p>
                <span className="text-[#151413] font-normal text-xs">
                  {certification.company}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col md:flex-row gap-4 justify-between items-center px-4 py-4 md:px-28 md:py-24">
          <div className=" w-full md:w-[608px]">
            <h2 className="text-3xl text-center md:text-left Poppins-Semibold text-[#141516]">
              Trusted by Companies and Partners
            </h2>
            <p className="text-[#141516] pt-3">
              We are trusted by SMEs and freelancers across the continent Here
              are some of the companies who have recommended our services{" "}
            </p>
          </div>

          <div className=" flex flex-wrap gap-8 justify-center items-center">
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
        <Footer />
      </div>
    </>
  );
};

export default Security;
