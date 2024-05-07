import React, { useState, useEffect, Fragment } from "react";
import Layout from "@/components/layout/dashboard-layout";
import Table from "@/components/table";
import Image from "next/image";
import Button from "@/components/button";
import Card from "@/components/Card";
import EmptyState from "@/components/EmptyState";
import TableRow from "@/components/TableRow";
import { getSettlementHistory } from "@/services/transaction";
import Dropdown from "@/components/Dropdown";
import Filter from "@/components/Filter";

interface HistoryProps {
  transactions: any[];
  isLoading: boolean;
  showFilter: boolean;
}

const SettlementHistory = () => {
  const [state, setState] = useState<HistoryProps>({
    transactions: [],
    isLoading: true,
    showFilter: false,
  });

  useEffect(() => {
    fetchSettlementHistory();
  }, []);

  const fetchSettlementHistory = async () => {
    const transactions = await getSettlementHistory();
    setState({ ...state, transactions, isLoading: false });
  };

  const columns = [
    "s/n",
    "settlement ID",
    "amount",
    "date",
    "settlement status",
    "settlement date",
    "approval status",
    "action",
  ];

  return (
    <Layout pageTitle="Settlement History" icon="/images/dashboard/logout.svg">
      <div className="">
        {state.isLoading ? (
          <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-white opacity-75 z-50"></div>
        ) : state.transactions.length !== 0 ? (
          <Fragment>
            <h2 className="text-xl font-semibold">Manage Settlement History</h2>
            <p className="text-sm pt-3 pb-5">
              Manage settlement history within your company{" "}
            </p>
            <Card>
              <div className="flex justify-between pb-5">
                <div className="relative">
                  <input
                    type="text"
                    id="searchInput"
                    name="searchInput"
                    placeholder="Search by status"
                    className="border-0 h-[40px] w-[392px] bg-[#F5F8FA] text-sm px-12 rounded-md"
                  />

                  <Image
                    src="/images/search.svg"
                    width={20}
                    height={20}
                    alt="Search Icon"
                    className="absolute top-[10px] left-3"
                  />
                </div>

                <div className="flex gap-3">
                  <Button
                    ariaLabel="Filter button"
                    text="Filter"
                    onClick={() =>
                      setState({ ...state, showFilter: !state.showFilter })
                    }
                    className="!w-24 !h-10"
                    plain
                  />
                  <Button
                    ariaLabel="Export button"
                    text="Export"
                    className="!w-24 !h-10"
                    plain
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Dropdown onOpen={state.showFilter}>
                  <Filter />
                </Dropdown>
              </div>

              <Table columns={columns} className="mt-7">
                {state.transactions.map((item: any, index: number) => (
                  <TableRow
                    key={index}
                    item={item}
                    numbering={index}
                    hasAction
                  />
                ))}
              </Table>
            </Card>
          </Fragment>
        ) : (
          <EmptyState
            title="No Settlement Accounts found"
            subTitle="We couldn't find any settlement account to this account"
            image="/images/history.svg"
          />
        )}
      </div>
    </Layout>
  );
};

export default SettlementHistory;
