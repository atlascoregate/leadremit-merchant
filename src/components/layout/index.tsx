import React, { useState, ReactNode } from "react";
import Navbar from "../dashboard/navbar";
import SideBarMobile from "../dashboard/sidebar-mobile";
import Sidebar from "../sidebar";
import NoSSR from "../noSSR";

interface DashboardLayoutProps {
  pageTitle: string;
  icon: string;
  children: ReactNode;
}

const Layout: React.FC<DashboardLayoutProps> = ({
  pageTitle,
  icon,
  children,
}) => {
  const [showSidebar, setShowSidebar] = useState(false);
  return (
    <NoSSR>
      <div className="min-h-screen">
        <Navbar pageTitle={pageTitle} icon={icon} />
        <SideBarMobile setter={setShowSidebar} />
        <Sidebar />
        <div className="xl:ml-[250px] h-screen overflow-y-scroll pt-24 pb-10 px-5 md:px-7 bg-[#fbfbfb]">
          {children}
        </div>
      </div>
    </NoSSR>
  );
};

export default Layout;
