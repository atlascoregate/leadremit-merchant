import React, { useState } from "react";
import Layout from "@/components/layout/dashboard-layout";
import DashboardNavbar from "@/components/dashboard/navbar";
import Table from "@/components/table";
import Image from "next/image";
import Button from "@/components/button";
import Modal from "@/components/modal";
import FloatingLabelInput from "@/components/floating-input";

interface SettlementAccountsProps {
  title: string;
}

const SettlementAccounts: React.FC<SettlementAccountsProps> = ({ title }) => {
  const data = [
    {
      sn: <p className="openSansLight text-xs">1</p>,
      accountName: <p className="openSansLight text-xs">Laguda temitayo Rahmon</p>,
      accountNumber: (
        <p className="openSansLight text-xs">0065511003 </p>
      ),
      bank: (
        <p className="ml-2 openSansLight text-xs pendingButton">Sterling Bank </p>
      ),

      status: (
        <p className="ml-2 openSansLight text-xs successButton">Successful</p>
      ),

    },
    {
      sn: <p className="openSansLight text-xs">1</p>,
      accountName: <p className="openSansLight text-xs">Laguda temitayo Rahmon</p>,
      accountNumber: (
        <p className="openSansLight text-xs">0065511003 </p>
      ),
      bank: (
        <p className="ml-2 openSansLight text-xs pendingButton">Sterling Bank </p>
      ),

      status: (
        <p className="ml-2 openSansLight text-xs successButton">Successful</p>
      ),
    },
    {
      sn: <p className="openSansLight text-xs">1</p>,
      accountName: <p className="openSansLight text-xs">Laguda temitayo Rahmon</p>,
      accountNumber: (
        <p className="openSansLight text-xs">0065511003 </p>
      ),
      bank: (
        <p className="ml-2 openSansLight text-xs pendingButton">Sterling Bank </p>
      ),

      status: (
        <p className="ml-2 openSansLight text-xs successButton">Successful</p>
      ),
    },
    {
      sn: <p className="openSansLight text-xs">1</p>,
      accountName: <p className="openSansLight text-xs">Laguda temitayo Rahmon</p>,
      accountNumber: (
        <p className="openSansLight text-xs">0065511003 </p>
      ),
      bank: (
        <p className="ml-2 openSansLight text-xs pendingButton">Sterling Bank </p>
      ),

      status: (
        <p className="ml-2 openSansLight text-xs successButton">Successful</p>
      ),
    },
  ];

  const columns = [
    { key: "sn", title: "S/N" },
    { key: "accountName", title: "ACCOUNT NAME" },
    { key: "accountNumber", title: "ACCOUNT NUMBER" },
    { key: "bank", title: "BANK" },
    { key: "status", title: "STATUS" },

  ];

  const handleInputChange = () => {
    console.log("nnn");
  };

  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const [value, setValue] = useState("");
  return (
    <Layout pageTitle={title}>
      <div>
        <DashboardNavbar />
        <div className="lg:p-10 mt-28 p-5">
          <div className="bg-white">
            <div className=" flex justify-between lg:p-8 p-2">
              <div className="relative">
                <input
                  type="text"
                  id="searchInput"
                  name="searchInput"
                  placeholder="Enter your search query..."
                  className="justify-center py-2 pl-10 pr-4 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 block sm:text-sm"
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


              <Button
                className="openSansLight text-white businessButton text-xs p-2 rounded"
                text="Add Settlement Account"
                ariaLabel="Add Settlement Account"
                onClick={openModal}
              />
              <Modal isOpen={isModalOpen} onClose={closeModal}>
                <div>


                  <FloatingLabelInput
                    name="Select Bank"
                    id="selectBank"
                    type="text"
                    htmlFor="selectBank"
                    value={value}
                    onChange={({ target }) => setValue(target.value)}
                  />
                  <FloatingLabelInput
                    name="Account Number"
                    id="accountNumber"
                    type="text"
                    htmlFor="accountNumber"
                    value={value}
                    onChange={({ target }) => setValue(target.value)}
                  />
                  <FloatingLabelInput
                    name="Account Name"
                    id="accountName"
                    type="text"
                    htmlFor="accountName"
                    value={value}
                    onChange={({ target }) => setValue(target.value)}
                  />

                  <Button
                    className="openSansLight text-white businessButton text-xs p-2 rounded"
                    text="Submit"
                    ariaLabel="Submit"

                  />
                </div>
              </Modal>
            </div>
            <Table data={data} columns={columns} />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SettlementAccounts;
