import React from "react";
import Layout from "@/components/layout/dashboard-layout";
import DashboardNavbar from "@/components/dashboard/navbar";
import Table from "@/components/table";
import Image from "next/image";

interface SettlementHistoryProps {
    title: string;
}

const SettlementHistory: React.FC<SettlementHistoryProps> = ({ title }) => {
    const data = [
        {
            sn: <p className="openSansLight text-xs">1</p>,
            totalAmount: <p className="openSansLight text-xs">₦150,000.00</p>,
            accountNumber: (
                <p className="openSansLight text-xs">28 Dec, 2023 12:00:00</p>
            ),
            bankCode: (
                <p className="ml-2 openSansLight text-xs  ">305</p>
            ),

            settlementReference: (
                <p className="ml-2 openSansLight text-xs   ">JQ2XPG5DL8AF4WY</p>
            ),
            subAccount: (
                <p className="openSansLight text-xs">Sub account</p>
            ),
            status: (
                <p className="openSansLight text-xs">Active</p>
            ),
            dateCreated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            dateUpdated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            action: (
                <Image
                    src="/images/eye-on.png"
                    alt="Dropdown-Img"
                    width={15}
                    height={15}
                    priority
                />
            ),
        },
        {
            sn: <p className="openSansLight text-xs">1</p>,
            totalAmount: <p className="openSansLight text-xs">₦150,000.00</p>,
            accountNumber: (
                <p className="openSansLight text-xs">28 Dec, 2023 12:00:00</p>
            ),
            bankCode: (
                <p className="ml-2 openSansLight text-xs  ">305</p>
            ),

            settlementReference: (
                <p className="ml-2 openSansLight text-xs   ">JQ2XPG5DL8AF4WY</p>
            ),
            subAccount: (
                <p className="openSansLight text-xs">Sub account</p>
            ),
            status: (
                <p className="openSansLight text-xs">Active</p>
            ),
            dateCreated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            dateUpdated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            action: (
                <Image
                    src="/images/eye-on.png"
                    alt="Dropdown-Img"
                    width={15}
                    height={15}
                    priority
                />
            ),
        },
        {
            sn: <p className="openSansLight text-xs">1</p>,
            totalAmount: <p className="openSansLight text-xs">₦150,000.00</p>,
            accountNumber: (
                <p className="openSansLight text-xs">28 Dec, 2023 12:00:00</p>
            ),
            bankCode: (
                <p className="ml-2 openSansLight text-xs  ">305</p>
            ),

            settlementReference: (
                <p className="ml-2 openSansLight text-xs   ">JQ2XPG5DL8AF4WY</p>
            ),
            subAccount: (
                <p className="openSansLight text-xs">Sub account</p>
            ),
            status: (
                <p className="openSansLight text-xs">Active</p>
            ),
            dateCreated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            dateUpdated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            action: (
                <Image
                    src="/images/eye-on.png"
                    alt="Dropdown-Img"
                    width={15}
                    height={15}
                    priority
                />
            ),
        },
        {
            sn: <p className="openSansLight text-xs">1</p>,
            totalAmount: <p className="openSansLight text-xs">₦150,000.00</p>,
            accountNumber: (
                <p className="openSansLight text-xs">28 Dec, 2023 12:00:00</p>
            ),
            bankCode: (
                <p className="ml-2 openSansLight text-xs  ">305</p>
            ),

            settlementReference: (
                <p className="ml-2 openSansLight text-xs   ">JQ2XPG5DL8AF4WY</p>
            ),
            subAccount: (
                <p className="openSansLight text-xs">Sub account</p>
            ),
            status: (
                <p className="openSansLight text-xs">Active</p>
            ),
            dateCreated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            dateUpdated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            action: (
                <Image
                    src="/images/eye-on.png"
                    alt="Dropdown-Img"
                    width={15}
                    height={15}
                    priority
                />
            ),
        },
        {
            sn: <p className="openSansLight text-xs">1</p>,
            totalAmount: <p className="openSansLight text-xs">₦150,000.00</p>,
            accountNumber: (
                <p className="openSansLight text-xs">28 Dec, 2023 12:00:00</p>
            ),
            bankCode: (
                <p className="ml-2 openSansLight text-xs  ">305</p>
            ),

            settlementReference: (
                <p className="ml-2 openSansLight text-xs   ">JQ2XPG5DL8AF4WY</p>
            ),
            subAccount: (
                <p className="openSansLight text-xs">Sub account</p>
            ),
            status: (
                <p className="openSansLight text-xs">Active</p>
            ),
            dateCreated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            dateUpdated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            action: (
                <Image
                    src="/images/eye-on.png"
                    alt="Dropdown-Img"
                    width={15}
                    height={15}
                    priority
                />
            ),
        },
        {
            sn: <p className="openSansLight text-xs">1</p>,
            totalAmount: <p className="openSansLight text-xs">₦150,000.00</p>,
            accountNumber: (
                <p className="openSansLight text-xs">28 Dec, 2023 12:00:00</p>
            ),
            bankCode: (
                <p className="ml-2 openSansLight text-xs  ">305</p>
            ),

            settlementReference: (
                <p className="ml-2 openSansLight text-xs   ">JQ2XPG5DL8AF4WY</p>
            ),
            subAccount: (
                <p className="openSansLight text-xs">Sub account</p>
            ),
            status: (
                <p className="openSansLight text-xs">Active</p>
            ),
            dateCreated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            dateUpdated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            action: (
                <Image
                    src="/images/eye-on.png"
                    alt="Dropdown-Img"
                    width={15}
                    height={15}
                    priority
                />
            ),
        },
        {
            sn: <p className="openSansLight text-xs">1</p>,
            totalAmount: <p className="openSansLight text-xs">₦150,000.00</p>,
            accountNumber: (
                <p className="openSansLight text-xs">28 Dec, 2023 12:00:00</p>
            ),
            bankCode: (
                <p className="ml-2 openSansLight text-xs  ">305</p>
            ),

            settlementReference: (
                <p className="ml-2 openSansLight text-xs   ">JQ2XPG5DL8AF4WY</p>
            ),
            subAccount: (
                <p className="openSansLight text-xs">Sub account</p>
            ),
            status: (
                <p className="openSansLight text-xs">Active</p>
            ),
            dateCreated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            dateUpdated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            action: (
                <Image
                    src="/images/eye-on.png"
                    alt="Dropdown-Img"
                    width={15}
                    height={15}
                    priority
                />
            ),
        },
        {
            sn: <p className="openSansLight text-xs">1</p>,
            totalAmount: <p className="openSansLight text-xs">₦150,000.00</p>,
            accountNumber: (
                <p className="openSansLight text-xs">28 Dec, 2023 12:00:00</p>
            ),
            bankCode: (
                <p className="ml-2 openSansLight text-xs  ">305</p>
            ),

            settlementReference: (
                <p className="ml-2 openSansLight text-xs   ">JQ2XPG5DL8AF4WY</p>
            ),
            subAccount: (
                <p className="openSansLight text-xs">Sub account</p>
            ),
            status: (
                <p className="openSansLight text-xs">Active</p>
            ),
            dateCreated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            dateUpdated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            action: (
                <Image
                    src="/images/eye-on.png"
                    alt="Dropdown-Img"
                    width={15}
                    height={15}
                    priority
                />
            ),
        },
        {
            sn: <p className="openSansLight text-xs">1</p>,
            totalAmount: <p className="openSansLight text-xs">₦150,000.00</p>,
            accountNumber: (
                <p className="openSansLight text-xs">28 Dec, 2023 12:00:00</p>
            ),
            bankCode: (
                <p className="ml-2 openSansLight text-xs  ">305</p>
            ),

            settlementReference: (
                <p className="ml-2 openSansLight text-xs   ">JQ2XPG5DL8AF4WY</p>
            ),
            subAccount: (
                <p className="openSansLight text-xs">Sub account</p>
            ),
            status: (
                <p className="openSansLight text-xs">Active</p>
            ),
            dateCreated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            dateUpdated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            action: (
                <Image
                    src="/images/eye-on.png"
                    alt="Dropdown-Img"
                    width={15}
                    height={15}
                    priority
                />
            ),
        },

        {
            sn: <p className="openSansLight text-xs">1</p>,
            totalAmount: <p className="openSansLight text-xs">₦150,000.00</p>,
            accountNumber: (
                <p className="openSansLight text-xs">28 Dec, 2023 12:00:00</p>
            ),
            bankCode: (
                <p className="ml-2 openSansLight text-xs">305</p>
            ),

            settlementReference: (
                <p className="ml-2 openSansLight text-xs">JQ2XPG5DL8AF4WY</p>
            ),
            subAccount: (
                <p className="openSansLight text-xs">Sub account</p>
            ),
            status: (
                <p className="openSansLight text-xs">Active</p>
            ),
            dateCreated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            dateUpdated: (
                <p className="openSansLight text-xs">28 Dec, 2023 04:23:08</p>
            ),
            action: (
                <Image
                    src="/images/eye-on.png"
                    alt="Dropdown-Img"
                    width={15}
                    height={15}
                    priority
                />
            ),
        },
    ];

    const columns = [
        { key: "sn", title: "S/N" },
        { key: "totalAmount", title: "TOTAL AMOUNT" },
        { key: "accountNumber", title: "ACCOUNT NUMBER" },
        { key: "bankCode", title: "BANK CODE" },
        { key: "settlementReference", title: "SETTLEMENT REFERENCE" },
        { key: "subAccount", title: "SUB ACCOUNT" },
        { key: "status", title: "STATUS" },
        { key: "dateCreated", title: "DATE CREATED" },
        { key: "dateUpdated", title: "DATE UPDATED" },
        { key: "action", title: "ACTION" },
    ];

    const handleInputChange = () => {
        console.log("nnn");
    };
    return (
        <Layout pageTitle={title}>
            <div>
                <DashboardNavbar />
                <div className="p-5">
                <Image
                    src="/images/dashboard/green-arrowback.svg"
                    alt="Dropdown-Img"
                    width={50}
                    height={50}
                    priority
                />
                    <div className="bg-white mt-5">
                        <div className="">
                            <div className="relative">
                                <input
                                    type="text"
                                    id="searchInput"
                                    name="searchInput"
                                    placeholder="Enter your search query..."
                                    className="flex justify-center py-2 pl-10 pr-4 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 w-full sm:text-sm"
                                />
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg
                                        className="h-5 w-5 text-gray-400"
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                        aria-hidden="true"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M8 3a5 5 0 015 5v1h4a1 1 0 110 2h-4v2a1 1 0 11-2 0V9a5 5 0 01-5-5zm5 7a3 3 0 11-6 0 3 3 0 016 0z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <Table data={data} columns={columns} />
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default SettlementHistory;
