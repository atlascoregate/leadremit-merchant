import React from "react";
import Layout from "@/components/layout/dashboard-layout";
import DashboardNavbar from "@/components/dashboard/navbar";
import Table from "@/components/table";
import Image from "next/image";
import Button from "@/components/button";
import Link from "next/link";

interface SubAccountsTableProps {
    title: string;
}

const SubAccountsTable: React.FC<SubAccountsTableProps> = ({ title }) => {
    const data = [
        {
            sn: <p className="openSansLight text-xs">1</p>,
            merchantName: <p className="openSansLight text-xs">Tflag</p>,
            merchantKey: (
                <div className="openSansLight text-xs flex">
                    <Image
                        src="/images/dashboard/copy.svg"
                        alt="Copy-Image"
                        width={15}
                        height={15}
                        priority
                    />
                    <p>vfggsbshehgwvvdvdgehehjejehrghrbhrhrjrhfgrhrh</p>

                </div>
            ),
            notifyEmail: (
                <p className="ml-2 openSansLight text-xs  ">lagudatemitayo2019@gmail.com </p>
            ),

            mode: (
                <p className="ml-2 openSansLight text-xs failButton"> Test</p>
            ),
            message: (
                <p className="ml-2 openSansLight text-xs  ">Driver License </p>
            ),
            action: (
                <Image
                    src="/images/dashboard/triple-dot.svg"
                    alt="Dropdown-Img"
                    width={3}
                    height={3}
                    priority
                />
            ),

        },
        {
            sn: <p className="openSansLight text-xs">2</p>,
            merchantName: <p className="openSansLight text-xs">Tflag</p>,
            merchantKey: (
                <div className="openSansLight text-xs flex">
                    <Image
                        src="/images/dashboard/copy.svg"
                        alt="Copy-Image"
                        width={15}
                        height={15}
                        priority
                    />
                    <p>vfggsbshehgwvvdvdgehehjejehrghrbhrhrjrhfgrhrh</p>

                </div>
            ),
            notifyEmail: (
                <p className="ml-2 openSansLight text-xs  ">lagudatemitayo2019@gmail.com </p>
            ),

            mode: (
                <p className="ml-2 openSansLight text-xs failButton"> Test</p>
            ),
            message: (
                <p className="ml-2 openSansLight text-xs  ">Driver License </p>
            ),
            action: (
                <Image
                    src="/images/dashboard/triple-dot.svg"
                    alt="Dropdown-Img"
                    width={3}
                    height={3}
                    priority
                />
            ),

        },
        {
            sn: <p className="openSansLight text-xs">3</p>,
            merchantName: <p className="openSansLight text-xs">Tflag</p>,
            merchantKey: (
                <div className="openSansLight text-xs flex">
                    <Image
                        src="/images/dashboard/copy.svg"
                        alt="Copy-Image"
                        width={15}
                        height={15}
                        priority
                    />
                    <p>vfggsbshehgwvvdvdgehehjejehrghrbhrhrjrhfgrhrh</p>

                </div>
            ),
            notifyEmail: (
                <p className="ml-2 openSansLight text-xs  ">lagudatemitayo2019@gmail.com </p>
            ),

            mode: (
                <p className="ml-2 openSansLight text-xs failButton"> Test</p>
            ),
            message: (
                <p className="ml-2 openSansLight text-xs  ">Driver License </p>
            ),
            action: (
                <Image
                    src="/images/dashboard/triple-dot.svg"
                    alt="Dropdown-Img"
                    width={3}
                    height={3}
                    priority
                />
            ),

        },
        {
            sn: <p className="openSansLight text-xs">4</p>,
            merchantName: <p className="openSansLight text-xs">Tflag</p>,
            merchantKey: (
                <div className="openSansLight text-xs flex">
                    <Image
                        src="/images/dashboard/copy.svg"
                        alt="Copy-Image"
                        width={15}
                        height={15}
                        priority
                    />
                    <p>vfggsbshehgwvvdvdgehehjejehrghrbhrhrjrhfgrhrh</p>

                </div>
            ),
            notifyEmail: (
                <p className="ml-2 openSansLight text-xs  ">lagudatemitayo2019@gmail.com </p>
            ),

            mode: (
                <p className="ml-2 openSansLight text-xs failButton"> Test</p>
            ),
            message: (
                <p className="ml-2 openSansLight text-xs  ">Driver License </p>
            ),
            action: (
                <Image
                    src="/images/dashboard/triple-dot.svg"
                    alt="Dropdown-Img"
                    width={3}
                    height={3}
                    priority
                />
            ),

        },
        {
            sn: <p className="openSansLight text-xs">5</p>,
            merchantName: <p className="openSansLight text-xs">Tflag</p>,
            merchantKey: (
                <div className="openSansLight text-xs flex">
                    <Image
                        src="/images/dashboard/copy.svg"
                        alt="Copy-Image"
                        width={15}
                        height={15}
                        priority
                    />
                    <p>vfggsbshehgwvvdvdgehehjejehrghrbhrhrjrhfgrhrh</p>

                </div>
            ),
            notifyEmail: (
                <p className="ml-2 openSansLight text-xs  ">lagudatemitayo2019@gmail.com </p>
            ),

            mode: (
                <p className="ml-2 openSansLight text-xs failButton"> Test</p>
            ),
            message: (
                <p className="ml-2 openSansLight text-xs  ">Driver License</p>
            ),
            action: (
                <Image
                    src="/images/dashboard/triple-dot.svg"
                    alt="Dropdown-Img"
                    width={3}
                    height={3}
                    priority
                />
            ),

        },
        {
            sn: <p className="openSansLight text-xs">6</p>,
            merchantName: <p className="openSansLight text-xs">Tflag</p>,
            merchantKey: (
                <div className="openSansLight text-xs flex">
                    <Image
                        src="/images/dashboard/copy.svg"
                        alt="Copy-Image"
                        width={15}
                        height={15}
                        priority
                    />
                    <p>vfggsbshehgwvvdvdgehehjejehrghrbhrhrjrhfgrhrh</p>

                </div>
            ),
            notifyEmail: (
                <p className="ml-2 openSansLight text-xs  ">lagudatemitayo2019@gmail.com </p>
            ),

            mode: (
                <p className="ml-2 openSansLight text-xs failButton"> Test</p>
            ),
            message: (
                <p className="ml-2 openSansLight text-xs  ">Driver License </p>
            ),
            action: (
                <Image
                    src="/images/dashboard/triple-dot.svg"
                    alt="Dropdown-Img"
                    width={3}
                    height={3}
                    priority
                />
            ),

        },
        {
            sn: <p className="openSansLight text-xs">7</p>,
            merchantName: <p className="openSansLight text-xs">Tflag</p>,
            merchantKey: (
                <div className="openSansLight text-xs flex">
                    <Image
                        src="/images/dashboard/copy.svg"
                        alt="Copy-Image"
                        width={15}
                        height={15}
                        priority
                    />
                    <p>vfggsbshehgwvvdvdgehehjejehrghrbhrhrjrhfgrhrh</p>

                </div>
            ),
            notifyEmail: (
                <p className="ml-2 openSansLight text-xs  ">lagudatemitayo2019@gmail.com </p>
            ),

            mode: (
                <p className="ml-2 openSansLight text-xs failButton"> Test</p>
            ),
            message: (
                <p className="ml-2 openSansLight text-xs  ">Driver License</p>
            ),
            action: (
                <Image
                    src="/images/dashboard/triple-dot.svg"
                    alt="Dropdown-Img"
                    width={3}
                    height={3}
                    priority
                />
            ),

        },
        {
            sn: <p className="openSansLight text-xs">8</p>,
            merchantName: <p className="openSansLight text-xs">Tflag</p>,
            merchantKey: (
                <div className="openSansLight text-xs flex">
                    <Image
                        src="/images/dashboard/copy.svg"
                        alt="Copy-Image"
                        width={15}
                        height={15}
                        priority
                    />
                    <p>vfggsbshehgwvvdvdgehehjejehrghrbhrhrjrhfgrhrh</p>

                </div>
            ),
            notifyEmail: (
                <p className="ml-2 openSansLight text-xs  ">lagudatemitayo2019@gmail.com </p>
            ),

            mode: (
                <p className="ml-2 openSansLight text-xs failButton"> Test</p>
            ),
            message: (
                <p className="ml-2 openSansLight text-xs  ">Driver License</p>
            ),
            action: (
                <Image
                    src="/images/dashboard/triple-dot.svg"
                    alt="Dropdown-Img"
                    width={3}
                    height={3}
                    priority
                />
            ),

        },
        {
            sn: <p className="openSansLight text-xs">9</p>,
            merchantName: <p className="openSansLight text-xs">Tflag</p>,
            merchantKey: (
                <div className="openSansLight text-xs flex">
                    <Image
                        src="/images/dashboard/copy.svg"
                        alt="Copy-Image"
                        width={15}
                        height={15}
                        priority
                    />
                    <p>vfggsbshehgwvvdvdgehehjejehrghrbhrhrjrhfgrhrh</p>

                </div>
            ),
            notifyEmail: (
                <p className="ml-2 openSansLight text-xs  ">lagudatemitayo2019@gmail.com </p>
            ),

            mode: (
                <p className="ml-2 openSansLight text-xs failButton"> Test</p>
            ),
            message: (
                <p className="ml-2 openSansLight text-xs  ">Driver License </p>
            ),
            action: (
                <Image
                    src="/images/dashboard/triple-dot.svg"
                    alt="Dropdown-Img"
                    width={3}
                    height={3}
                    priority
                />
            ),

        },
        {
            sn: <p className="openSansLight text-xs">10</p>,
            merchantName: <p className="openSansLight text-xs">Tflag</p>,
            merchantKey: (
                <div className="openSansLight text-xs flex">
                    <Image
                        src="/images/dashboard/copy.svg"
                        alt="Copy-Image"
                        width={15}
                        height={15}
                        priority
                    />
                    <p>vfggsbshehgwvvdvdgehehjejehrghrbhrhrjrhfgrhrh</p>

                </div>
            ),
            notifyEmail: (
                <p className="ml-2 openSansLight text-xs  ">lagudatemitayo2019@gmail.com </p>
            ),

            mode: (
                <p className="ml-2 openSansLight text-xs failButton"> Test</p>
            ),
            message: (
                <p className="ml-2 openSansLight text-xs  ">Driver License </p>
            ),
            action: (
                <Image
                    src="/images/dashboard/triple-dot.svg"
                    alt="Dropdown-Img"
                    width={3}
                    height={3}
                    priority
                />
            ),

        },
    ];

    const columns = [
        { key: "sn", title: "S/N" },
        { key: "merchantName", title: "ACCOUNT NAME" },
        { key: "merchantKey", title: "ACCOUNT NUMBER" },
        { key: "notifyEmail", title: "BANK" },
        { key: "mode", title: "Mode" },
        { key: "message", title: "Message" },
        { key: "action", title: "ACTION" },

    ];

    const handleInputChange = () => {
        console.log("nnn");
    };
    return (
        <Layout pageTitle={title}>
            <div>
                <DashboardNavbar />
                <div className="lg:p-10 p-2 mt-28 lg:mt-5">
                    <div className="bg-white">
                        <div className=" flex justify-between lg:p-8 p-2">
                            <div className="w-1/2">
                                <input
                                    type="text"
                                    id="searchInput"
                                    name="searchInput"
                                    placeholder="Enter your search query..."
                                    className="w-full py-2 pl-10 pr-4 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 block sm:text-sm"
                                />

                            </div>

                            <div className="flex">
                                <Link href="/dashboard/my-business/sub-accounts/form">
                                    <Button
                                        className="openSansLight text-white businessButton text-xs p-2 rounded"
                                        text="Add New Sub Account"
                                        ariaLabel="Add New Sub Account"
                                    />
                                </Link>
                                <Link href="/dashboard/my-business/sub-accounts/documentation">
                                    <Button
                                        className="openSansLight text-white businessButton text-xs p-2 rounded"
                                        text="Documentation"
                                        ariaLabel="Documentation"
                                    /></Link>
                            </div>
                        </div>
                        <Table data={data} columns={columns} />
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default SubAccountsTable;
