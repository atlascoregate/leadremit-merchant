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

        <section className="bg-[#F5F8FA] pt-28 py-14 flex justify-center items-center gap-10">
          <div>
            <h1 className="text-5xl font-semibold">Top-notch Security</h1>
            <p className="w-[577px] leading-7 pt-5">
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
          <h1 className="font-semibold text-3xl">
            Our Compliance Certifications
          </h1>
          <div className="grid grid-cols-3 justify-center items-center gap-10 mt-12">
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

        <section className="flex justify-between items-center px-28 my-24">
          <div className="w-[608px]">
            <h2 className="text-3xl Poppins-Semibold text-[#141516]">
              Trusted by Companies and Partners
            </h2>
            <p className="text-[#141516] pt-3">
              We are trusted by SMEs and freelancers across the continent Here
              are some of the companies who have recommended our services{" "}
            </p>
          </div>

          <div className="flex items-center gap-10">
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
