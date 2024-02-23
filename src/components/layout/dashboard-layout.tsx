import React, { useState, ReactNode } from 'react';
import Head from 'next/head';
import Sidebar from '../dashboard/sidebar';
import SideBarMobile from '../dashboard/sidebar-mobile';

interface DashboardLayoutProps {
    pageTitle?: string;
    children: ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ pageTitle, children }) => {
    let titleConcat = "Responsive Sidebar Example";
    if (pageTitle) titleConcat = `${pageTitle} | ${titleConcat}`;

    const [showSidebar, setShowSidebar] = useState(false);

    return (
        <>
            <Head>
                <title>{titleConcat}</title>
            </Head>
            <div className="min-h-screen">
                <div className="flex">
                    <SideBarMobile setter={setShowSidebar} />
                    <Sidebar show={showSidebar} setter={setShowSidebar} />
                    <div className="flex flex-col flex-grow w-screen md:w-full min-h-screen">
                        {children}
                    </div>
                </div>
            </div>
        </>
    );
};

export default DashboardLayout;
