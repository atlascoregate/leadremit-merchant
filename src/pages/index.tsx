"use client";
import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/icon";
import WebPageTitle from "@/components/WebPageTitle";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Testimonials from "@/components/Testimonials";

// const { initTracker, startTracking } = useContext(TrackerContext);

const features = [
  {
    id: 1,
    icon: "card",
    title: "Card Payment",
    description:
      "With our card payment solution, merchant security is guaranteed whilst boosting your customers confidence",
  },
  {
    id: 2,
    icon: "cash",
    title: "Transfer",
    description:
      "You can be sure of secured transactions when you make and receive payments using our transfer service",
  },
  {
    id: 3,
    icon: "invoicing",
    title: "Invoicing",
    description:
      "Send invoices and receive payment with few clicks by leveraging on our invoicing solution",
  },
  {
    id: 4,
    icon: "payment-system",
    title: "Payment System",
    description:
      "Choose your own preferred payment system via transfer or card",
  },
];

export const partners = [
  {
    id: 1,
    src: "/images/techpay.svg",
    width: 120,
    height: 42,
    alt: "Tech pay logo",
  },
  {
    id: 2,
    src: "/images/paddycover.svg",
    width: 85,
    height: 65,
    alt: "Paddy cover logo",
  },
  {
    id: 3,
    src: "/images/vfd.svg",
    width: 180,
    height: 50,
    alt: "VFD logo",
  },
];

export default function Home() {
  // useEffect(() => {
  //   initTracker();
  //   startTracking();
  // }, []);
  return (
    <>
      <WebPageTitle title="Sarepay Business Portal | Sarepay Merchant Portal" />
      <div className="Poppins-Regular">
        <Header />

        <section className="pt-[140px] md:pt-[160px] xl:pt-[190px] pb-36">
          <div className="flex justify-center flex-col xl:flex-row text-center xl:text-left items-center gap-5">
            <div className="w-full xl:w-[576px]">
              <h1 className="text-3xl xl:text-5xl Poppins-Semibold leading-[45px] xl:leading-[60px] w-full xl:w-[533px] text-[#212121]">
                Seamless and <span className="text-primary">Reliable</span>{" "}
                Transactions for Your Business
              </h1>
              <p className="text-base font-normal pt-2 md:pt-7 leading-7 w-full md:w-[574px]">
                Simplify your financial transactions with Sarepay, your trusted
                partner in payment solutions. Whether you&apos;re a startup, a
                registered business, or a non-profit entity, Sarepay is designed
                to make payments effortless and efficient.
              </p>
              <Link href="/onboarding/join-us">
                <button className="border border-primary hover:bg-primary hover:text-white h-[45px] mt-5 text-primary rounded-lg text-sm cursor-pointer px-10">
                  Get Started
                </button>
              </Link>

              <div className="mt-12 mb-7 flex flex-col xl:block items-center xl:mb-0">
                <p className="font-black">Trusted by Companies and Partners</p>
                <div className="flex items-center justify-center md:justify-start flex-wrap gap-8 mt-5">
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
              </div>
            </div>

            <div className="hidden md:block">
              <Icon name="landing-image1" />
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-center text-white bg-[url('/images/features-bg.svg')] bg-cover bg-no-repeat px-10">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="flex justify-center items-center gap-5 py-5"
            >
              <Icon name={feature.icon} />

              <div className="flex flex-col justify-start">
                <p className="font-semibold text-lg">{feature.title}</p>
                <span className="text-xs block w-[210px] pt-2 leading-5">
                  {feature.description}
                </span>
              </div>
            </div>
          ))}
        </section>

        <section
          className="flex flex-col md:flex-row justify-center items-start gap-24 pt-32 pb-28 px-10 xl:px-0"
          style={{
            backgroundImage: "linear-gradient(to right, white 80%, #D7E3FF)",
          }}
        >
          <Image
            src="/images/stacked-cards.svg"
            width={475}
            height={495}
            alt="Stacked cards"
          />

          <div className="w-full xl:w-[486px]">
            <p className="text-3xl xl:text-4xl font-semibold leading-[50px]">
              Integrate your Payment Software in a matter of minutes.
            </p>

            <div className="pt-3 leading-7">
              <p>
                Say goodbye to complicated setups and long wait times. With
                Sarepay, you can integrate your payment software in just a
                matter of minutes.
              </p>
              <p className="pt-5 leading-7">
                Our user-friendly platform ensures a smooth and hassle-free
                integration process, allowing you to start processing payments
                quickly and efficiently.
              </p>
            </div>
          </div>
        </section>

        <section className="flex flex-col xl:flex-row justify-center items-center gap-10 bg-[#F5F8FA] py-8">
          <Image
            src="/images/landing-image2.svg"
            alt="Landing page image"
            width={668}
            height={573}
            priority
          />

          <div className="w-full xl:w-[486px] p-5 xl:pr-0">
            <p className="text-2xl xl:text-4xl font-semibold leading-[40px] xl:leading-[50px]">
              Reach more customers with easier, seamless payment solutions.
            </p>

            <div className="pt-3">
              <p className="leading-7">
                Expand your customer base and enhance your payment experience
                with Sarepay.
              </p>
              <p className="pt-5 leading-7">
                Our seamless payment solutions make it easier than ever to
                connect with your customers with just one click.
              </p>
            </div>
          </div>
        </section>

        <section className="flex flex-col xl:flex-row items-center justify-center gap-16 py-20 px-14 xl:px-0">
          <div className="w-full xl:w-[491px]">
            <p className="text-2xl xl:text-4xl font-semibold leading-[40px] xl:leading-[50px]">
              Best way to receive money locally
            </p>
            <p className="pt-5 leading-7">
              Receiving payments has never been easier. Sarepay offers the best
              solutions for receiving money locally, ensuring that your
              transactions are quick, secure, and hassle-free.
            </p>

            <div className="flex items-center gap-5 mt-5">
              <Link href="/onboarding/join-us">
                <button className="bg-primary h-[45px] mt-5 text-white rounded-lg text-sm cursor-pointer px-10">
                  Get Started
                </button>
              </Link>

              <Link href="/onboarding/join-us">
                <button className="border border-primary hover:bg-primary hover:text-white h-[45px] mt-5 text-primary rounded-lg text-sm cursor-pointer px-10">
                  Learn More
                </button>
              </Link>
            </div>
          </div>

          <div className="flex items-center flex-col justify-center gap-10 xl:w-[486px]">
            <div>
              <Icon name="people" />
              <p className="Poppins-Semibold pt-5">Reliable Customer Support</p>
              <p className="font-medium leading-7 pt-2">
                Our dedicated support team is always here to assist you. Whether
                you need help with setup or have questions about your
                transactions, we&apos;re here to ensure a smooth experience.
              </p>
            </div>

            <div>
              <Icon name="bank" />
              <p className="Poppins-Semibold pt-5">Licensed by CBN</p>
              <p className="font-medium leading-7 pt-2">
                Sarepay is fully licensed by the Central Bank of Nigeria (CBN).
                We are committed to ensuring compliance and security, handling
                your transactions with the utmost care and integrity. Trust
                Sarepay for reliable and regulated payment solutions.
              </p>
            </div>
          </div>
        </section>

        <section className="flex flex-col xl:flex-row items-center justify-center gap-14 py-20 px-14 xl:px-4">
          <div className="w-full xl:w-[571px]">
            <p className="text-2xl xl:text-4xl font-semibold leading-[40px] xl:leading-[50px]">
              Sarepay provides the best value for you
            </p>
            <p className="py-5 leading-7">
              We always ready to help by providing the best service in the filed
              of finance for you good finance provides a better life
            </p>

            <Image
              src="/images/landing-image3.svg"
              width={490}
              height={318}
              alt="Landing page image"
            />
          </div>

          <div className="flex flex-col items-center justify-center gap-5 xl:w-[487px]">
            <div className="xl:flex items-start gap-5">
              <Icon name="star" />
              <div className="pt-5 xl:pt-0">
                <p className="Poppins-Semibold">Excellent Transaction Rates</p>
                <p className="font-medium leading-7 pt-5">
                  Enjoy exceptional transaction rates with Sarepay. Our
                  competitive pricing ensures cost-effectiveness without
                  compromising on service quality. Experience seamless payments
                  with great value—choose Sarepay today.
                </p>
              </div>
            </div>

            <div className="xl:flex items-start gap-5 py-5">
              <Icon name="security" />
              <div className="pt-5 xl:pt-0">
                <p className="Poppins-Semibold">
                  Payments can be made securely
                </p>
                <p className="text-sm font-medium leading-7">
                  At Sarepay, making payments securely is our priority.
                  Experience peace of mind with our robust security measures,
                  ensuring your transactions are safe and protected at all
                  times.
                </p>
              </div>
            </div>

            <div className="xl:flex items-start gap-5">
              <Icon name="partnership" />
              <div className="pt-5 xl:pt-0">
                <p className="Poppins-Semibold">Strategic Partnership</p>
                <p className="text-sm font-medium leading-7">
                  At Sarepay, we prioritize customer satisfaction through
                  strategic partnerships with leading financial institutions to
                  enable secure payments.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* <Testimonials /> */}

        <Footer />
      </div>
    </>
  );
}
