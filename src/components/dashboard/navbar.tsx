import { useState } from "react";
import Image from "next/image";
import useAuthentication from "@/stores/useAuthentication";
import { capitalizeFirstLetter } from "@/util/utils";
import Icon from "../icon";
import Link from "next/link";
import Dropdown from "../Dropdown";
import { handleLogOut } from "@/util/utils";
import Notifications from "../Notifications";

interface ComponentProps {
  pageTitle: string;
  icon: string;
}

const Navbar = ({ pageTitle, icon }: ComponentProps) => {
  const { business_name, firstname } = useAuthentication().user || {};

  const [state, setState] = useState({
    showProfileMenu: false,
    showNotifications: false,
  });

  const closeDropdown = () => {
    setState({
      ...state,
      showProfileMenu: false,
      showNotifications: false,
    });
  };

  return (
    <header className="fixed md:right-0 xl:left-[250px] z-10 bg-white w-full xl:w-auto">
      <div className="h-auto flex px-6 py-3 items-center justify-between">
        <div className="flex items-center gap-3">
          <Icon name={icon} color="#164988" size="20" />
          <div className="text-lg text-primary font-semibold">{pageTitle}</div>
        </div>

        <div className="flex items-center cursor-pointer">
          <div className="flex gap-5 items-center">
            <Image
              src="/images/dashboard/notification.svg"
              alt="Notification"
              width={32}
              height={32}
              onClick={() =>
                setState({
                  ...state,
                  showNotifications: !state.showNotifications,
                })
              }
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

            <div
              className="flex items-center gap-5"
              onClick={() =>
                setState({ ...state, showProfileMenu: !state.showProfileMenu })
              }
            >
              <div className="flex flex-col">
                <span className="text-base font-semibold">
                  {capitalizeFirstLetter(business_name)}
                </span>
                <span className="text-sm">
                  Welcome back,
                  <span className="text-primary font-semibold">
                    {capitalizeFirstLetter(firstname)}
                  </span>
                </span>
              </div>
              <Icon name="caret-down" className="flex" />
            </div>
          </div>

          <div className="hidden md:block">
            {
              <Dropdown
                onOpen={state.showProfileMenu}
                onClose={closeDropdown}
                className="shadow-lg w-[230px] fixed z-10 right-5 top-[63px]"
              >
                <ul className="list-none p-0">
                  <li
                    className="flex items-center gap-3 text-xs font-medium cursor-pointer hover:text-primary"
                    onClick={handleLogOut}
                  >
                    <Icon name="logout" className="flex" />
                    <span>Log Out</span>
                  </li>
                </ul>
              </Dropdown>
            }
          </div>

          <div className="hidden md:block">
            {
              <Dropdown
                onOpen={state.showNotifications}
                onClose={closeDropdown}
                className="shadow-lg w-[400px] fixed z-10 right-[350px] top-[63px]"
              >
                <Notifications />
              </Dropdown>
            }
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
