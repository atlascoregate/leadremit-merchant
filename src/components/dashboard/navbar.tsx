import Image from "next/image";
import useAuthentication from "@/stores/useAuthentication";
import { capitalizeFirstLetter } from "@/util/utils";
import Icon from "../icon";
import Link from "next/link";

interface ComponentProps {
  pageTitle: string;
  icon: string;
}

const Navbar = ({ pageTitle, icon }: ComponentProps) => {
  const { business_name, firstname } = useAuthentication().user || {};

  return (
    <header className="fixed md:right-0 xl:left-[250px] z-10 bg-white w-full xl:w-auto">
      <div className="h-auto flex px-6 py-3 items-center justify-between">
        <div className="flex items-center gap-3">
          <Icon name={icon} color="#164988" size="20" />
          <div className="text-lg text-primary font-semibold">{pageTitle}</div>
        </div>

        <div className="flex items-center gap-5 cursor-pointer">
          <Image
            src="/images/dashboard/notification.svg"
            alt="Notification"
            width={32}
            height={32}
          />
          <span className="h-6 border-l border-solid border-[#97beed]"></span>

          <Link href="/settings">
            <Image
              src="/images/dashboard/avatar.avif"
              alt="Profile Picture"
              width={35}
              height={35}
              className="rounded-full"
              priority
            />
          </Link>

          <Link href="/settings">
            <div className="flex flex-col">
              <span className="text-base font-semibold">
                {capitalizeFirstLetter(business_name)}
              </span>

              <span className="text-sm">
                Welcome back,&nbsp;
                <span className="text-primary font-semibold">
                  {capitalizeFirstLetter(firstname)}
                </span>
              </span>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
