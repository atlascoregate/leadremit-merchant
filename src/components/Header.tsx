import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import Icon from "./icon";
import { useState } from "react";

const links = [
  {
    id: 1,
    title: "Home",
    href: "/",
  },
  {
    id: 2,
    title: "About Us",
    href: "/about",
  },
  {
    id: 3,
    title: "Developers",
    href: "/developers",
  },
  {
    id: 4,
    title: "Security",
    href: "/security",
  },
  {
    id: 5,
    title: "FAQ",
    href: "/faq",
  },
  {
    id: 6,
    title: "Contact Us",
    href: "/contact",
  },
];

const Header = () => {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 bg-white z-10 xl:flex items-center gap-3 xl:gap-6 justify-between xl:justify-around py-3 pt-5 px-4 xl:px-0 shadow-sm">
      <div className="flex justify-between items-center">
        <Link href="/">
          <Image
            src="/images/logo-blue.svg"
            width={169}
            height={42}
            alt="Sarepay Logo"
            priority
          />
        </Link>

        <Icon
          name={isOpen ? "close" : "hamburger"}
          className="cursor-pointer xl:hidden"
          onClick={() => setIsOpen(!isOpen)}
        />
      </div>

      <ul
        className={`md:flex justify-center gap-10 ${
          isOpen ? "flex flex-col pt-7" : "hidden"
        }`}
      >
        {links.map((link) => (
          <li
            key={link.id}
            className={`text-sm font-semibold text-[#1C192D] hover:text-primary ${
              router.pathname === link.href
                ? "text-primary underline-animation"
                : "landing-page-hover"
            }`}
          >
            <Link href={link.href}>{link.title}</Link>
          </li>
        ))}
      </ul>

      <div
        className={`flex items-center gap-3 ${
          isOpen ? "pt-10" : "hidden xl:block"
        }`}
      >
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
  );
};

export default Header;
