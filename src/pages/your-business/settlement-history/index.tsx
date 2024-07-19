import React, { useEffect, Fragment, useState } from "react";
import Layout from "@/components/layout";
import Table from "@/components/table";
import Image from "next/image";
import Button from "@/components/button";
import Card from "@/components/Card";
import Dropdown from "@/components/Dropdown";
import Filter from "@/components/Filter";
import EmptyState from "@/components/EmptyState";
import TableSkeleton from "@/components/TableSkeleton";
import useClickEvent from "@/stores/useClickEvent";
import { useRouter } from "next/router";
import WebPageTitle from "@/components/WebPageTitle";
import useFilter from "@/stores/useFilter";
import { getSettlementHistory } from "@/services/transaction";
import { notifyError } from "@/util/utils";

interface StateProps {
  isLoading: boolean;
  settlements: any[];
}

const SettlementHistory = () => {
  const {
    filterSettlementsHistory,
    showFilter,
    toggleFilter,
    getSettlementsHistoryLoading,
    handleLoaderVisibility,
  } = useFilter();
  const [searchInput, setSearchInput] = useState('');

  const { handleClick } = useClickEvent();
  const router = useRouter();

  const [state, setState] = useState<StateProps>({
    isLoading: true,
    settlements: [],
  });

  const fetchSettlementHistory = async () => {
    try {
      const settlements = await getSettlementHistory();
      setState((prevState: any) => ({
        ...prevState,
        settlements,
        isLoading: false,
      }));
    } catch (error: any) {
      notifyError(error.message);
    } finally {
      setState((prevState) => ({
        ...prevState,
        isLoading: false,
      }));
    }
  };

  const fetchFilteredSettlements = async () => {
    const { settlements } = await filterSettlementsHistory();
    setState((prevState) => ({
      ...prevState,
      settlements,
      isLoading: false,
    }));
    handleLoaderVisibility(false);
  };

  const columns = [
    "s/n",
    "amount",
    "date",
    "settlement status",
    "settlement date",
    "approval status",
    "action",
  ];

  const handleParamsChange = (event: any) => {
    setSearchInput(event.target.value);
  };

  const fetchSearchedSettlementHistory = async () => {
    const settlements = await getSettlementHistory({ search: searchInput });
    setState((prevState: any) => ({
      ...prevState,
      settlements,
      isLoading: false,
    }));  };

    useEffect(() => {
      if (searchInput) {
        fetchSearchedSettlementHistory();
      } else {
        fetchSettlementHistory();
      }
    }, [searchInput]);

  return (
    <Layout pageTitle="Settlement History" icon="history">
      <WebPageTitle title="Settlement History | Sarepay Merchant Portal" />
      <div className="">
        <h2 className="text-xl font-semibold">Manage Settlement History</h2>
        <p className="text-sm pt-3 pb-5">
          Manage settlement history within your company{" "}
        </p>
        {state.isLoading || getSettlementsHistoryLoading ? (
          <TableSkeleton />
        ) : state.settlements?.length !== 0 ? (
          <Fragment>
            <Card>
              <div className="flex justify-between pb-5">
                <div className="relative">
                  <input
                    type="text"
                    id="searchInput"
                    name="searchInput"
                    placeholder="Search by status"
                    className="border-0 h-[40px] w-[392px] outline-none bg-[#F5F8FA] text-sm px-12 rounded-md"
                    onChange={handleParamsChange}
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
                    onClick={() => toggleFilter()}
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
                <Dropdown onOpen={showFilter} onClose={toggleFilter}>
                  <Filter
                    filterCallback={fetchFilteredSettlements}
                    resetCallback={fetchSettlementHistory}
                  />
                </Dropdown>
              </div>

              <Table columns={columns} className="mt-7">
                {state.settlements?.map((item: any, index: number) => (
                  <tr
                    key={item.id}
                    className="border-b last:border-none border-grey-200"
                  >
                    <td className="text-sm px-5 py-6">{index + 1}</td>
                    <td className="text-sm px-5 py-6">{item.total_amount}</td>
                    <td className="text-sm px-5 py-6">{item.created_at}</td>
                    <td className="text-xs px-5 py-6">
                      <div
                        className={`text-center rounded-lg py-1 px-3 ${
                          item.settlement_status === "Approved"
                            ? "text-success bg-[#E9F7EF]"
                            : "text-danger bg-[#e0440326]"
                        }`}
                      >
                        {item.settlement_status}
                      </div>
                    </td>
                    <td className="text-sm px-5 py-6">
                      {item.settlement_date}
                    </td>
                    <td className="text-xs px-5 py-6">
                      <div
                        className={`text-center rounded-lg py-1 px-3 ${
                          item.approval_status === "Approved"
                            ? "text-success bg-[#E9F7EF]"
                            : "text-danger bg-[#e0440326]"
                        }`}
                      >
                        {item.approval_status}
                      </div>
                    </td>
                    <td
                      className="text-sm px-5 py-6"
                      onClick={() => {
                        handleClick(item);
                        router.push(
                          `/your-business/settlement-history/${item.id}`
                        );
                      }}
                    >
                      <Image
                        src="/images/eye-on-dark.svg"
                        className="cursor-pointer"
                        alt="Eye Icon"
                        width={24}
                        height={24}
                        priority
                      />
                    </td>
                  </tr>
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
