import React, { useLayoutEffect, Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import ActiveLink from "../activeLink";
import { sidebarLinks } from "@/constants";
import Icon from "../icon";
import { useRouter } from "next/router";
import { yourBusiness, disbursement, collections } from "@/constants";
import { useState } from "react";
import { notifyError, notifySuccess } from "@/util/utils";
import Cookies from "js-cookie";

interface StateProps {
  activeSidebar: any[];
  subLinksTitle: string;
}

const Sidebar = () => {
  const [state, setState] = useState<StateProps>({
    activeSidebar: sidebarLinks,
    subLinksTitle: "",
  });
  const router = useRouter();

  const handleLogOut = async () => {
    try {
      Cookies.remove("accessToken");
      localStorage.clear();
      notifySuccess("Logged Out");
      router.push({
        pathname: "/onboarding/sign-in",
      });
    } catch (error) {
      notifyError("Log Out Failed");
    }
  };

  const renderSidebarMenu = () => {
    switch (true) {
      case router.pathname.includes("/dashboard/your-business"):
        setState({
          ...state,
          activeSidebar: yourBusiness,
          subLinksTitle: "Your Business",
        });
        break;

      case router.pathname.includes("/dashboard/disbursements"):
        setState({
          ...state,
          activeSidebar: disbursement,
          subLinksTitle: "Disbursement History",
        });
        break;

      case router.pathname.includes("/dashboard/collections"):
        setState({
          ...state,
          activeSidebar: collections,
          subLinksTitle: "Collections",
        });
        break;

      default:
        setState({
          ...state,
          activeSidebar: sidebarLinks,
          subLinksTitle: "",
        });
        break;
    }
  };

  useLayoutEffect(() => {
    renderSidebarMenu();
  }, []);
  return (
    <Fragment>
      <aside className="hidden xl:flex flex-col fixed h-screen overflow-y-scroll overflow-x-hidden bg-sarepay pl-3 pt-2 w-[250px] ease-in-out duration-500 top-0 z-9">
        {
          <ul className="flex flex-col list-none px-0">
            <li className="mb-3.5 font-semibold">
              <Link href="/dashboard">
                <Image
                  src="/images/sarepay-logo.svg"
                  alt="SarePayLogo"
                  className="mt-6"
                  width={120}
                  height={120}
                  priority
                />
              </Link>
            </li>

            <li className="mt-20">
              <div>
                {state.activeSidebar !== sidebarLinks && (
                  <>
                    <div
                      className="flex items-center gap-3 pt-5 pb-10 cursor-pointer"
                      onClick={() => router.push("/dashboard")}
                    >
                      <Icon name="grey-arrow" />
                      <span className="text-[#a4b0c3] text-sm">Main Menu</span>
                    </div>

                    <p className="text-base text-white pb-7 font-semibold">
                      {state.subLinksTitle}
                    </p>
                  </>
                )}
                <ul>
                  {state.activeSidebar.map((item, idx) => {
                    const { href, icon, title } = item;

                    return (
                      <li key={idx} className="mb-7 font-semibold">
                        <ActiveLink href={href} icon={icon} title={title} />
                      </li>
                    );
                  })}
                </ul>

                <span
                  className="fixed bottom-10 flex items-center gap-3 p-2.5 cursor-pointer"
                  onClick={handleLogOut}
                >
                  <Icon name="logout" />
                  <span className="mt-0.5 font-semi-bold text-[#a4b0c3] text-sm">
                    Log Out
                  </span>
                </span>
              </div>
            </li>
          </ul>
        }
      </aside>
    </Fragment>
  );
};

export default Sidebar;
