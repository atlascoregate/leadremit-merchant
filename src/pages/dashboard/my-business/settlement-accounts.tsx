import React, { useState, useEffect } from "react";
import Layout from "@/components/layout/dashboard-layout";
import Table from "@/components/table";
import Image from "next/image";
import Button from "@/components/button";
import Modal from "@/components/modal";
import FloatingLabelInput from "@/components/floating-input";
import Card from "@/components/Card";
import { getSettlementAccounts } from "@/services/transaction";

interface SettlementAccountsProps {
  title: string;
}

const SettlementAccounts: React.FC<SettlementAccountsProps> = ({ title }) => {
  const [accounts, setAccounts] = useState([]);

  useEffect(() => {
    fetchSettlementAccounts();
  }, []);

  const fetchSettlementAccounts = async () => {
    const accounts = await getSettlementAccounts();
    setAccounts(accounts);
  };

  const data = [
    {
      sn: "1",
      accountNumber: "0065511003",
      accountName: "Laguda Johnson",
      bank: "Sterling bank",
      status: "successful",
    },
    {
      sn: "2",
      accountNumber: "0065511003",
      accountName: "Laguda Johnson",
      bank: "Sterling bank",
      status: "Elvis Johnson",
    },
    {
      sn: "3",
      accountNumber: "0065511003",
      accountName: "Laguda Johnson",
      bank: "Sterling bank",
      status: "Elvis Johnson",
    },
    {
      sn: "4",
      accountNumber: "0065511003",
      accountName: "Laguda Johnson",
      bank: "Sterling bank",
      status: "Elvis Johnson",
    },
  ];

  const columns = [
    "date",
    "account name",
    "account number",
    "bank",
    "status",
    ""
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const [value, setValue] = useState("");
  return (
    <Layout pageTitle="Settlement Accounts" icon="/images/dashboard/logout.svg">
      <div className="">
        <h2 className="text-xl font-semibold">Manage Settlement Account</h2>
        <p className="text-sm pt-3 pb-5">
          Manage Settlement Account within your company{" "}
        </p>
        {/* <div className="bg-white"> */}
        {/* <div className=" flex justify-between lg:p-8 p-2">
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
          </div> */}
        <Card>
          <div className="flex justify-between pb-5">

            <div className="relative">
            <input
              type="text"
              id="searchInput"
              name="searchInput"
              placeholder="Search users by name, email or date"
              className="border-0 h-[40px] w-[392px] bg-[#F5F8FA] text-sm px-12 rounded-md"
            />

            <Image src="/images/search.svg" width={20} height={20} alt="Search Icon" className="absolute top-[10px] left-3" />
            </div>

            <Button
              ariaLabel="settlement button"
              text="Add Settlement"
              className="!w-[191px]"
              primary
            />
          </div>
          <Table columns={columns} className="mt-7">
            {accounts.map((item: any) => (
              <tr key={item.id}>
                <td className="text-sm">{item.created_at}</td>
                <td className="text-sm">{item.account_name}</td>
                <td className="text-sm">{item.account_number}</td>
                <td className="text-sm">{item.bank_name}</td>
                <td className="text-sm">{item.status}</td>
              </tr>
            ))}
          </Table>
        </Card>
        {/* </div> */}
      </div>
    </Layout>
  );
};

export default SettlementAccounts;
