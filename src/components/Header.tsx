import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";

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
    href: "/contact-us",
  },
];

const Header = () => {
  const router = useRouter();
  return (
    <header className="fixed left-0 right-0 top-0 bg-white z-10 flex items-center gap-3 xl:gap-6 justify-around py-3 pt-5 shadow-sm">
      <Link href="/">
        <Image
          src="/images/logo-blue.svg"
          width={169}
          height={42}
          alt="Sarepay Logo"
          priority
        />
      </Link>

      <ul className="hidden md:flex justify-center gap-10">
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
  );
};

export default Header;
