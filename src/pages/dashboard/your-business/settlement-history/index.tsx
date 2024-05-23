import React, { useEffect, Fragment, useState } from "react";
import Layout from "@/components/layout/dashboard-layout";
import Table from "@/components/table";
import Image from "next/image";
import Button from "@/components/button";
import Card from "@/components/Card";
import Dropdown from "@/components/Dropdown";
import Filter from "@/components/Filter";
import EmptyState from "@/components/EmptyState";
import TableRow from "@/components/TableRow";
import useSettlementHistory from "@/stores/useSettlementHistory";

const SettlementHistory = () => {
  const { getSettlementHistoryLoading, getSettlementHistory, settlements } =
    useSettlementHistory();

  const [showFilter, setShowFilter] = useState(false);

  useEffect(() => {
    getSettlementHistory();
  }, []);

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
        {getSettlementHistoryLoading ? (
          <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-white opacity-75 z-50"></div>
        ) : settlements?.length !== 0 ? (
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
                    className="border-0 h-[40px] w-[392px] outline-none bg-[#F5F8FA] text-sm px-12 rounded-md"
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
                    onClick={() => setShowFilter(!showFilter)}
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

              {/* <div className="flex justify-end">
                <Dropdown onOpen={showFilter}>
                  <Filter
                    filterCallback={fetchFilteredCollections}
                    resetCallback={getSettlementHistory}
                  />
                </Dropdown>
              </div> */}

              <Table columns={columns} className="mt-7">
                {settlements?.map((item: any, index: number) => (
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
            title="No Settlement History found"
            subTitle="We couldn't find any settlement history to this account"
            image="/images/history.svg"
          />
        )}
      </div>
    </Layout>
  );
};

export default SettlementHistory;
