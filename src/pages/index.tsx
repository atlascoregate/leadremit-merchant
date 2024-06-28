import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/icon";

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
      "Transacting online makes it very easy for me to do business online and market products only through the internet ",
    image: "",
    name: "Laguda Temitayo",
    date: "2 November 2021",
    background: "#164988",
    color: "#C5E9FB",
  },
  {
    id: 2,
    quote:
      "Managing clinical programs and Expert Medical Opinion a person qualified to practice medicine, especially one who specializes.",
    image: "",
    name: "Emmanuel Obadofin",
    date: "29 August 2021",
    background: "#F5F8FA",
    color: "#1C192D",
  },
  {
    id: 3,
    quote:
      "I always make my appointment at the same times as bringing my children. We are always seen on time and the dentist friendly",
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
    <div className="Poppins-Regular">
      <header className="fixed left-0 right-0 top-0 bg-white z-10 flex items-center gap-3 xl:gap-6 justify-around border border-primary py-3 rounded-2xl mx-5 xl:mx-[90px] my-[37px]">
        <Image
          src="/images/logo-blue.svg"
          width={169}
          height={42}
          alt="Sarepay Logo"
        />

        <ul className="hidden md:flex justify-center gap-10">
          {links.map((link) => (
            <li key={link.id} className="text-sm font-semibold text-[#1C192D]">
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
              {" "}
              SarePay redefines your business as you make and accept fast and
              seamless payments anywhere in the world should be SarePay helps
              your business to make and accept fast and seamless payments
              anywhere in the world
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
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.{" "}
            </p>
            <p className="pt-5 leading-7">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.{" "}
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
            Reach more customers with easier, seamless payment solutions with
            one click.
          </p>

          <div className="pt-3">
            <p className="leading-7">
              We&apos;re with you every step of the way. Our support lines are
              open 24/7 for you.
            </p>
            <p className="pt-5 leading-7">
              Our payment security structure is triple authenticated to
              guarantee a safe transaction. secured payments via strong
              partnerships with financial institutions. low processing fee! Just
              what you need for your business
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
            Join over 1 million people who choose us for fast and secure online
            payment method . We are simply & cheaper than banks and non-banks.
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

        <div className="flex items-center flex-wrap xl:flex-nowrap justify-center gap-5 w-[486px]">
          <div>
            <Icon name="people" />
            <p className="font-semibold pt-5">Over 2 million customers</p>
            <p className="text-sm font-medium leading-6 pt-2">
              Velit officia consequat duis enim velit mollit. Exercitation
              veniam consequat sunt nostrud amet.
            </p>
          </div>

          <div>
            <Icon name="bank" />
            <p className="font-semibold pt-5">Licensed by Bank Wakanda</p>
            <p className="text-sm font-medium leading-6 pt-2">
              Amet minim mollit non Exercitation veniam consequat sunt nostrud
              dummy content.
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
              <p className="font-black">Excellent Transaction Rates</p>
              <p className="text-sm font-medium leading-6 pt-5">
                Reach more customers with easier, seamless payment solutions
                with one click.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-5 py-10">
            <Icon name="security" />
            <div>
              <p className="font-black">Payments can be made securely</p>
              <p className="text-sm font-medium leading-6 pt-5">
                Online payments are easier to process, give you more information
                online, and make processing faster.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-5">
            <Icon name="partnership" />
            <div>
              <p className="font-black">Strategic Partnership</p>
              <p className="text-sm font-medium leading-6 pt-5">
                Secured payments via strong partnerships with financial
                institutions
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
              SarePay redefines your business as you make and accept fast and
              seamless payments anywhere in the world.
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
                <p className="text-sm text-white font-semibold">Back to Top</p>
              </div>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
