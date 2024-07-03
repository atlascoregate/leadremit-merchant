import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/icon";
import WebPageTitle from "@/components/WebPageTitle";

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

const links = [
  {
    id: 1,
    title: "Home",
    href: "#",
  },
  {
    id: 2,
    title: "About Us",
    href: "#",
  },
  {
    id: 3,
    title: "Developers",
    href: "#",
  },
  {
    id: 4,
    title: "Security",
    href: "#",
  },
  {
    id: 5,
    title: "FAQ",
    href: "#",
  },
  {
    id: 6,
    title: "Contact Us",
    href: "#",
  },
];

const testimonials = [
  {
    id: 1,
    quote:
      "SarePay has revolutionized our payment processing. The integration was seamless, and our transactions have never been more secure.",
    image: "",
    name: "Laguda Temitayo",
    date: "2 November 2021",
    background: "#164988",
    color: "#C5E9FB",
  },
  {
    id: 2,
    quote:
      "Partnering with SarePay has been one of our best decisions. Their reliable and regulated payment solutions give us and our customers peace of mind.",
    image: "",
    name: "Emmanuel Obadofin",
    date: "29 August 2021",
    background: "#F5F8FA",
    color: "#1C192D",
  },
  {
    id: 3,
    quote:
      "SarePay's exceptional transaction rates have helped us save significantly while maintaining top-notch service quality and cost effectiveness",
    image: "",
    name: "Adbulazeeez Asesanya",
    date: "22 August 2021",
    background: "#F1FAFF",
    color: "#1C192D",
  },
];

const partners = [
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
    width: 120,
    height: 42,
    alt: "Paddy cover logo",
  },
];

export default function Home() {
  return (
    <>
      <WebPageTitle title="Home | Sarepay Merchant Portal" />
      <div className="Poppins-Regular">
        <header className="fixed left-0 right-0 top-0 bg-white z-10 flex items-center gap-3 xl:gap-6 justify-around border-2 border-primary py-3 rounded-2xl mx-5 xl:mx-[90px] my-[37px]">
          <Image
            src="/images/logo-blue.svg"
            width={169}
            height={42}
            alt="Sarepay Logo"
          />

          <ul className="hidden md:flex justify-center gap-10">
            {links.map((link) => (
              <li
                key={link.id}
                className="text-sm font-semibold text-[#1C192D]"
              >
                {link.title}
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/onboarding/sign-in">
              <button className="border border-primary h-[40px] text-primary hover:bg-primary hover:text-white rounded-lg text-sm cursor-pointer px-7">
                Login
              </button>
            </Link>

            <Link href="/onboarding/join-us">
              <button className="bg-primary h-[40px] text-white rounded-lg text-sm cursor-pointer px-7">
                Sign Up
              </button>
            </Link>
          </div>
        </header>

        <section className="pt-[220px] pb-28">
          <div className="flex justify-center flex-col xl:flex-row text-center xl:text-left items-center gap-5">
            <div className="w-[576px]">
              <h1 className="text-5xl font-semibold leading-[60px] w-[533px]">
                Payments made easy with SarePay
              </h1>
              <p className="text-base font-normal pt-2 md:pt-7 leading-7 w-full md:w-[574px]">
                Simplify your financial transactions with SarePay, your trusted
                partner in payment solutions. Whether you&apos;re a startup, a
                registered business, or a non-profit entity, SarePay is designed
                to make payments effortless and efficient.
              </p>
              <Link href="/onboarding/join-us">
                <button className="border border-primary hover:bg-primary hover:text-white h-[45px] mt-5 text-primary rounded-lg text-sm cursor-pointer px-10">
                  Get Started
                </button>
              </Link>

              <div className="mt-12 mb-7 xl:mb-0">
                <p className="font-black">Trusted by Companies and Partners</p>
                <div className="flex items-center gap-10 mt-5">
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

            <div>
              <Icon name="landing-image1" />
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 xl:grid-cols-4 gap-5 items-center text-white bg-[url('/images/features-bg.svg')] bg-cover bg-no-repeat px-10">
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
          className="flex justify-center items-start gap-24 pt-32 pb-28 px-10 xl:px-0"
          style={{
            backgroundImage: "linear-gradient(to right, white 80%, #D7E3FF)",
          }}
        >
          <Image
            src="/images/stacked-cards.svg"
            width={437}
            height={467}
            alt="Stacked cards"
          />

          <div className="w-[486px]">
            <p className="text-4xl font-semibold leading-[50px]">
              Integrate your Payment Software in a matter of minutes.
            </p>

            <div className="pt-3 leading-7">
              <p>
                Say goodbye to complicated setups and long wait times. With
                SarePay, you can integrate your payment software in just a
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

        <section className="flex justify-center items-start bg-[#F5F8FA] py-8">
          <Image
            src="/images/landing-image2.svg"
            alt="Landing page image"
            width={608}
            height={556}
          />

          <div className="w-[486px] pr-5 xl:pr-0">
            <p className="text-4xl font-semibold leading-[50px]">
              Reach more customers with easier, seamless payment solutions.
            </p>

            <div className="pt-3">
              <p className="leading-7">
                Expand your customer base and enhance your payment experience
                with SarePay.
              </p>
              <p className="pt-5 leading-7">
                Our seamless payment solutions make it easier than ever to
                connect with your customers with just one click.
              </p>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center gap-16 py-20 px-14 xl:px-0">
          <div className="w-[491px]">
            <p className="text-4xl font-semibold leading-[50px]">
              Best way to receive money locally
            </p>
            <p className="pt-5 leading-7">
              Receiving payments has never been easier. SarePay offers the best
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

          <div className="flex items-center flex-col justify-center gap-10 w-[486px]">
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
                SarePay is fully licensed by the Central Bank of Nigeria (CBN).
                We are committed to ensuring compliance and security, handling
                your transactions with the utmost care and integrity. Trust
                SarePay for reliable and regulated payment solutions.
              </p>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center gap-14 py-20 px-14 xl:px-4">
          <div className="w-[571px]">
            <p className="text-4xl font-semibold leading-[50px]">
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

          <div className="flex flex-col items-center justify-center gap-5 w-[487px]">
            <div className="flex items-start gap-5">
              <Icon name="star" />
              <div>
                <p className="Poppins-Semibold">Excellent Transaction Rates</p>
                <p className="font-medium leading-7 pt-5">
                  Enjoy exceptional transaction rates with SarePay. Our
                  competitive pricing ensures cost-effectiveness without
                  compromising on service quality. Experience seamless payments
                  with great value—choose SarePay today.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5 py-5">
              <Icon name="security" />
              <div>
                <p className="Poppins-Semibold">
                  Payments can be made securely
                </p>
                <p className="text-sm font-medium leading-7">
                  At SarePay, making payments securely is our priority.
                  Experience peace of mind with our robust security measures,
                  ensuring your transactions are safe and protected at all
                  times.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <Icon name="partnership" />
              <div>
                <p className="Poppins-Semibold">Strategic Partnership</p>
                <p className="text-sm font-medium leading-7">
                  At SarePay, we prioritize customer satisfaction through
                  strategic partnerships with leading financial institutions to
                  enable secure payments.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="testimonials-section pt-20 pb-28">
          <div className="w-[649px] mx-auto">
            <p className="font-semibold text-4xl text-center flex justify-center leading-[50px]">
              Sayings of people who like doing business With Sarepay
            </p>
          </div>

          <div className="grid grid-cols-3 items-center gap-5 px-16 xl:px-36 pt-14">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className={`p-10 rounded-lg ${
                  testimonial.name === "Laguda Temitayo"
                    ? "text-white bg-[#164988]"
                    : testimonial.name === "Emmanuel Obadofin"
                    ? "bg-[#F5F8FA]"
                    : "bg-[#F1FAFF]"
                }`}
              >
                <p>{testimonial.quote}</p>

                <div className="flex items-center gap-5 mt-10">
                  <Image
                    src="/images/dashboard/avatar.avif"
                    alt="Profile Picture"
                    width={60}
                    height={60}
                    className="rounded-full"
                    priority
                  />

                  <div>
                    <p className="Poppins-Semibold">{testimonial.name}</p>
                    <p className="text-xs pt-1">{testimonial.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="bg-[url('/images/features-bg.svg')] bg-cover bg-no-repeat text-white">
          <div className="flex justify-center xl:justify-around py-16 gap-5 xl:px-[161px]">
            <div>
              <Link href="/dashboard">
                <Image
                  src="/images/sarepay-logo.svg"
                  alt="SarePayLogo"
                  className="mt-3"
                  width={120}
                  height={120}
                  placeholder="blur"
                  blurDataURL={"/images/sarepay-logo.svg"}
                />
              </Link>

              <p className="text-sm md:w-[339px] font-semibold leading-6 mt-5">
                SarePay redefines your business by enabling you to make and
                accept fast, seamless payments. Experience efficient and secure
                transactions that elevate your business operations.{" "}
                <Link className="underline" href="/onboarding/join-us">
                  Sign up now!
                </Link>
              </p>
            </div>

            <div>
              <ul className="text-sm list-none leading-10 p-0 m-0">
                <li className="Poppins-Semibold pb-2">Developers</li>
                <Link href="#">
                  <li>Overview</li>
                </Link>
                <Link href="#">
                  <li>Documentation</li>
                </Link>

                <Link href="#">
                  <li>Integrations</li>
                </Link>
              </ul>
            </div>

            <div>
              <ul className="text-sm list-none leading-10 p-0 m-0">
                <li className="Poppins-Semibold pb-2">Support</li>
                <Link href="#">
                  <li>FAQ</li>
                </Link>
                <Link href="#">
                  <li>Contact Us</li>
                </Link>
              </ul>
            </div>

            <div>
              <ul className="text-white text-sm list-none leading-10 p-0 m-0">
                <li className="Poppins-Semibold pb-2">Information</li>
                <Link href="#">
                  <li>About</li>
                </Link>
                <Link href="#">
                  <li>Blog</li>
                </Link>

                <Link href="#">
                  <li>Careers</li>
                </Link>
              </ul>
            </div>

            <div>
              <ul className="text-white text-sm list-none leading-10 p-0 m-0">
                <li className="Poppins-Semibold pb-2">Legal</li>
                <Link href="#">
                  <li>Terms of Use</li>
                </Link>
                <Link href="#">
                  <li>Privacy Policy</li>
                </Link>

                <Link href="#">
                  <li>Terms & Conditions</li>
                </Link>
              </ul>
            </div>
          </div>

          <div className="flex justify-between px-10 py-6">
            <p className="text-sm text-white font-semibold">
              &copy; {new Date().getFullYear()} SarePay. All Rights Reserved
            </p>

            <div>
              <Link href="#top">
                <div className="flex items-center gap-2">
                  <Icon name="caret-top" className="flex" />
                  <p className="text-sm text-white font-semibold">
                    Back to Top
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
