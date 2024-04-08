import Image from "next/image";

interface ComponentProps {
  pageTitle: string;
  icon: string;
}

const DashboardNavbar = ({ pageTitle, icon }: ComponentProps) => {
  return (
    <header className="fixed md:right-0 xl:left-[250px] bg-white w-full xl:w-auto">
      <div className="h-auto flex px-6 py-3  items-center justify-between">
        <div className="flex items-center gap-3">
          <Image
            src={icon}
            alt="Page Icon"
            className="menuDash"
            width={20}
            height={20}
            priority
          />
          <div className="text-lg text-primary font-semibold">{pageTitle}</div>
        </div>

        <div className="flex items-center gap-3">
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
              src="/images/dashboard/avatar.svg"
              alt="Profile Picture"
              layout="fill"
              priority
            />
          </div>

          <h6 className="text-base font-semibold">Tlag Entertainment </h6>
        </div>
      </div>
    </header>
  );
};

export default DashboardNavbar;
