import React, { useState, useEffect, Fragment } from "react";
import Layout from "@/components/layout/dashboard-layout";
import Table from "@/components/table";
import Image from "next/image";
import Button from "@/components/button";
import Card from "@/components/Card";
import { getSettlementAccounts } from "@/services/transaction";
import AddSettlementAccount from "./add-account";
import EmptyState from "@/components/EmptyState";
import TableRow from "@/components/TableRow";
import TableSkeleton from "@/components/TableSkeleton";

interface AccountProps {
  accounts: any[];
  isLoading: boolean;
}

const SettlementAccounts = () => {
  const [state, setState] = useState<AccountProps>({
    accounts: [],
    isLoading: true,
  });

  useEffect(() => {
    fetchSettlementAccounts();
  }, []);

  const fetchSettlementAccounts = async () => {
    const accounts = await getSettlementAccounts();
    setState({ ...state, accounts, isLoading: false });
  };

  const columns = [
    "s/n",
    "account name",
    "account number",
    "bank",
    "status",
    "date",
  ];

  const formattedData = state.accounts.map((item: any) => ({
    account_name: item.account_name,
    account_number: item.account_number,
    bank: item.bank_name,
    status: item.status,
    date: item.created_at,
  }))

  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <Layout pageTitle="Settlement Accounts" icon="/images/dashboard/logout.svg">
      <div className="">
        {state.isLoading ? (
          <TableSkeleton singleButton />
        ) : state.accounts.length !== 0 ? (
          <Fragment>
            <h2 className="text-xl font-semibold">Manage Settlements Account</h2>
            <p className="text-sm pt-3 pb-5">
              Manage settlement accounts within your company{" "}
            </p>

            <Card>
              <div className="flex justify-between pb-5">
                <div className="relative">
                  <input
                    type="text"
                    id="searchInput"
                    name="searchInput"
                    placeholder="Search users by name, email or date"
                    className="border-0 h-[40px] w-[392px] bg-[#F5F8FA] outline-none text-sm px-12 rounded-md"
                  />

                  <Image
                    src="/images/search.svg"
                    width={20}
                    height={20}
                    alt="Search Icon"
                    className="absolute top-[10px] left-3"
                  />
                </div>

                <Button
                  ariaLabel="settlement button"
                  text="Add Settlement"
                  onClick={openModal}
                  primary
                  medium
                />
              </div>
              <Table columns={columns} className="mt-7">
                {formattedData.map((item: any, index: number) => (
                  <TableRow key={index} item={item} numbering={index} />
                ))}
              </Table>
            </Card>
          </Fragment>
        ) : (
          <EmptyState
            title="No Settlement Accounts found"
            subTitle="We couldn't find any settlement account to this account"
            image="/images/send-envelope.svg"
          >
            <Button
              text="Add Settlement Account"
              ariaLabel="Add settlement button"
              className="!w-[191px] !h-[48px]"
              onClick={openModal}
              primary
            />
          </EmptyState>
        )}
        <AddSettlementAccount
          isModalOpen={isModalOpen}
          closeModal={closeModal}
          fetchSettlementAccounts={fetchSettlementAccounts}
        />
      </div>
    </Layout>
  );
};

export default SettlementAccounts;
