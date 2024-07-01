import React, { useState, useEffect, Fragment } from "react";
import Layout from "@/components/layout";
import Table from "@/components/table";
import Image from "next/image";
import IconWrapper from "@/components/IconWrapper";
import Card from "@/components/Card";
import { getDisbursementHistory } from "@/services/disbursement";
import EmptyState from "@/components/EmptyState";
import Button from "@/components/button";
import Dropdown from "@/components/Dropdown";
import Filter from "@/components/Filter";
import useClickEvent from "@/stores/useClickEvent";
import useFilter from "@/stores/useFilter";
import TableSkeleton from "@/components/TableSkeleton";
import "react-loading-skeleton/dist/skeleton.css";
import useDisbursement from "@/stores/useDisbursement";
import WebPageTitle from "@/components/WebPageTitle";

interface DisbursementProps {
  disbursementHistory: any[];
  isLoading: boolean;
  showDisbursements: boolean;
}

const DisbursementHistory = () => {
  const { selectedItem, handleClick } = useClickEvent();
  const [searchInput, setSearchInput] = useState('');
  const { getDisbursementHistoryLoading } = useFilter((state) => state);
  const {
    searchDisbursementHistory,
  } = useDisbursement();

  const {
    filterDisbursementHistory,
    initiateFilter,
    showFilter,
    toggleFilter,
    handleLoaderVisibility,
  } = useFilter();

  const [state, setState] = useState<DisbursementProps>({
    disbursementHistory: [],
    isLoading: true,
    showDisbursements: false,
  });

  const fetchDisbursementHistory = async () => {
    handleLoaderVisibility(true);
    const disbursementHistory = await getDisbursementHistory();
    setState({ ...state, disbursementHistory, isLoading: false });
    handleLoaderVisibility(false);
  };

  const fetchFilteredDisbursements = async () => {
    const { disbursements } = await filterDisbursementHistory();
    setState({ ...state, disbursementHistory: disbursements, isLoading: false });
  };
  const fetchSearchedDisbursements = async () => {
    const { disbursements } = await searchDisbursementHistory({ search: searchInput });
    setState({ ...state, disbursementHistory: disbursements, isLoading: false });
  };
  const handleActionClick = (item: any) => {
    handleClick(item);
    setState({ ...state, showDisbursements: true });
  };

  const handleParamsChange = (event: any) => {
    setSearchInput(event.target.value);
  };

  const columns = [
    "s/n",
    "ref",
    "amount",
    "processing fee",
    "balance before",
    "current balance",
    "status",
    "created at",
    "",
  ];

  useEffect(() => {
    if (initiateFilter) {
      fetchFilteredDisbursements();
    } else {
      fetchDisbursementHistory();
    }
  }, [initiateFilter]);

  useEffect(() => {
    if (searchInput) {
      fetchSearchedDisbursements();
    } else {
      fetchDisbursementHistory();
    }
  }, [searchInput]);
  
  return (
    <Layout
      pageTitle="Disbursements History"
      icon="disbursement"
    >
      <WebPageTitle title="Disbursement History | Sarepay Merchant Portal" />
      <div>
        {state.isLoading || getDisbursementHistoryLoading ? (
          <Fragment>
            <TableSkeleton />
          </Fragment>
        ) : state.disbursementHistory?.length !== 0 ? (
          <Fragment>
              <h2 className="text-xl font-semibold">Manage Disbursement History</h2>
            <p className="text-sm pt-3 pb-5">
              Manage disbursement accounts within your company
            </p>

            <Card className="mt-10">
              <div className="flex justify-between pb-5">
                <div className="relative">
                  <input
                    type="text"
                    id="searchInput"
                    name="searchInput"
                    placeholder="Search by status"
                    onChange={handleParamsChange}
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
              <div className="relative flex justify-end -mt-4">
                <Dropdown onOpen={showFilter}>
                  <Filter
                    filterCallback={fetchFilteredDisbursements}
                    resetCallback={fetchDisbursementHistory}
                  />
                </Dropdown>
              </div>

              <Table columns={columns} className="mt-7">
                {state.disbursementHistory?.map((item: any, index: number) => (
                  <tr
                    key={index}
                    className="border-b last:border-none border-grey-200"
                  >
                    <td className="text-sm px-5 py-6">{index + 1}</td>
                    <td className="text-sm px-5 py-6">
                      {item.reference || "Nil"}
                    </td>
                    <td className="text-sm px-5 py-6">
                      {item.amount}
                    </td>
                    <td className="text-sm px-5 py-6">{item.processing_fee}</td>
                    <td className="text-sm px-5 py-6">
                      {item.balance_before}
                    </td>

                    <td className="text-sm px-5 py-6">
                      {item.current_balance}
                    </td>
                    <td className="text-sm px-5 py-6">{item.status}</td>
                    <td className="text-sm px-5 py-6">{item.created_at}</td>

                    <td onClick={() => handleActionClick(item)}>
                      <IconWrapper
                        src="/images/eye-on-dark.svg"
                        className="cursor-pointer"
                        alt="Eye Icon"
                        width={24}
                        height={24}
                      />
                    </td>
                  </tr>
                ))}
              </Table>
            </Card>
          </Fragment>
        ) : (
          <EmptyState
            title="No Disbursements found"
            subTitle="We couldn't find any disbursements for this account"
            image="/images/send-envelope.svg"
          />
        )}
      </div>
    </Layout>
  );
};

export default DisbursementHistory;
