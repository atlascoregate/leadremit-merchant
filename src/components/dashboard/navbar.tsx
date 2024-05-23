import Image from "next/image";
import useAuthentication from "@/stores/useAuthentication";
import { capitalizeFirstLetter } from "@/util/utils";

interface ComponentProps {
  pageTitle: string;
  icon: string;
}

const DashboardNavbar = ({ pageTitle, icon }: ComponentProps) => {
  const { user } = useAuthentication();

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

        <div className="flex items-center gap-3 cursor-pointer">
          <div
            style={{
              width: 45,
              height: 45,
              overflow: "hidden",
              borderRadius: "25%",
              position: "relative",
            }}
          >
            <Image
              // src="/images/dashboard/avatar.svg"
              src="/images/dashboard/avatar.avif"
              alt="Profile Picture"
              width={80}
              height={80}
              className="rounded-full"
              priority
            />
          </div>

          <p className="text-base font-normal poppinsRegular">
            {capitalizeFirstLetter(user?.business_name) ?? "Default Business"}
          </p>

          <Image
            src="/images/dashboard/caret-down.svg"
            alt="Page Icon"
            className="menuDash"
            width={20}
            height={20}
            priority
          />
        </div>
      </div>
    </header>
  );
};

export default DashboardNavbar;
