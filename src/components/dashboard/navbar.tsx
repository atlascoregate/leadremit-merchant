import Image from "next/image";
import useAuthentication from "@/stores/useAuthentication";
import { capitalizeFirstLetter } from "@/util/utils";

interface ComponentProps {
  pageTitle: string;
  icon: string;
}

const DashboardNavbar = ({ pageTitle, icon }: ComponentProps) => {
  const { business_name, firstname } = useAuthentication().user || {};

  return (
    <header className="fixed md:right-0 xl:left-[250px] z-10 bg-white w-full xl:w-auto">
      <div className="h-auto flex px-6 py-3 items-center justify-between">
        <div className="flex items-center gap-3">
          <Image
            src={icon}
            alt="Page Icon"
            className="menuDash"
            width={20}
            height={20}
            priority
          />
          <div className="text-lg text-primary poppinsRegular font-semibold">
            {pageTitle}
          </div>
        </div>

        <div className="flex items-center gap-5 cursor-pointer">
          <Image
            src="/images/dashboard/notification.svg"
            alt="Notification"
            width={32}
            height={32}
          />
          <span className="h-6 border-l border-solid border-[#97beed]"></span>

          <Image
            src="/images/dashboard/avatar.avif"
            alt="Profile Picture"
            width={35}
            height={35}
            className="rounded-full"
            priority
          />

          <div className="flex flex-col">
            <span className="text-base font-normal poppinsRegular">
              {capitalizeFirstLetter(business_name)}
            </span>

            <span className="poppinsRegular text-sm">
              Welcome back,{" "}
              <span className="text-primary font-semibold">
                {capitalizeFirstLetter(firstname)}
              </span>
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardNavbar;
