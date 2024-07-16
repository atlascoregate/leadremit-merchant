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
import TransactionDetails from "@/components/transactionDetails";
import Filter from "@/components/Filter";
import useClickEvent from "@/stores/useClickEvent";
import useFilter from "@/stores/useFilter";
import TableSkeleton from "@/components/TableSkeleton";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { copyToClipboard } from "@/util/utils";
import { getBankDetails } from "@/services/user";
import Icon from "@/components/icon";
import WebPageTitle from "@/components/WebPageTitle";
import useDisbursement from "@/stores/useDisbursement";
import { useRouter } from "next/router";


interface DisbursementsProps {
  disbursementsHistory: any[];
  isLoading: boolean;
  showDisbursements: boolean;
}

const DisbursementHistory = () => {
  const [searchInput, setSearchInput] = useState('');
  const { selectedItem, handleClick } = useClickEvent();
  const router = useRouter();
  const {
    searchDisbursementHistory,
  } = useDisbursement();


  const {
    filterDisbursementHistory,
    showFilter,
    toggleFilter,
    handleLoaderVisibility,
    getDisbursementHistoryLoading,
  } = useFilter();

  const [state, setState] = useState<DisbursementsProps>({
    disbursementsHistory: [],
    isLoading: true,
    showDisbursements: false,
  });

  useEffect(() => {
    fetchBankDetails();
  }, []);

  useEffect(() => {
    fetchDisbursementHistory();
  }, []);

  const fetchDisbursementHistory = async () => {
    handleLoaderVisibility(true);

    const disbursementsHistory = await getDisbursementHistory();

    setState((prevState) => ({
      ...prevState,
      disbursementsHistory,
      isLoading: false,
    }));
    handleLoaderVisibility(false);
  };

  const fetchFilteredDisbursements = async () => {
    const { disbursements } = await filterDisbursementHistory();
    setState((prevState) => ({
      ...prevState,
      disbursementsHistory: disbursements,
      isLoading: false,
    }));
  };

  const fetchBankDetails = async () => {
    const bankDetails = await getBankDetails();
    setState((prevState) => ({
      ...prevState,
      bankDetails,
      isLoading: false,
    }));
  };

  const handleActionClick = (item: any) => {
    handleClick(item);
    setState({ ...state, showDisbursements: true });
  };

  const columns = [
    "s/n",
    "ref",
    "amount",
    "charge",
    "balance before",
    "balance after",
    "date",
    "status",
    "action",
  ];

  const handleParamsChange = (event: any) => {
    setSearchInput(event.target.value);
  };

  const fetchSearchedDisbursements = async () => {
    const { disbursements } = await searchDisbursementHistory({ search: searchInput });
    setState({ ...state, disbursementsHistory: disbursements, isLoading: false });
  };

  const fetchExportDisbursements = async () => {
    try {
      setState({ ...state, isLoading: true });
      const { disbursements } = await searchDisbursementHistory({ export: true });
      setState({ ...state, disbursementsHistory: disbursements, isLoading: false });
    } catch (error) {
      setState({ ...state, isLoading: false });
    }
  };

  useEffect(() => {
    if (searchInput) {
      fetchSearchedDisbursements();
    } else {
      fetchDisbursementHistory();
    }
  }, [searchInput]);


  return (
    <Layout pageTitle="Disbursements History" icon="disbursement">
      <WebPageTitle title="Disbursements History | Sarepay Merchant Portal" />
      <div>
        <h2 className="text-xl font-semibold">Manage Disbursement History</h2>
        <p className="text-sm pt-3 pb-5">
          Manage disbursement accounts within your company
        </p>
      </div>
      <div>
        {state.isLoading || getDisbursementHistoryLoading ? (
          <Fragment>
            <TableSkeleton />
          </Fragment>
        ) : state.disbursementsHistory.length !== 0 ? (
          <Fragment>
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
                    onClick={fetchExportDisbursements}
                    plain
                  />
                </div>
              </div>
              <div className="relative flex justify-end -mt-4">
                <Dropdown onOpen={showFilter} onClose={toggleFilter}>
                  <Filter
                    filterCallback={fetchFilteredDisbursements}
                    resetCallback={fetchDisbursementHistory}
                  />
                </Dropdown>
              </div>

              <Table columns={columns} className="mt-7">
                {state.disbursementsHistory.map((item: any, index: number) => (
                  <tr
                    key={index}
                    className="border-b last:border-none border-grey-200"
                  >
                    <td className="text-sm px-5 py-6">{index + 1}</td>
                    <td className="text-sm px-5 py-6">
                      {item.reference || "N/A"}
                    </td>
                    <td className="text-sm px-5 py-6">{item.amount}</td>
                    <td className="text-sm px-5 py-6">
                      {item.processing_fee}
                    </td>
                    <td className="text-sm px-5 py-6">
                      {item.balance_before}
                    </td>

                    <td className="text-sm px-5 py-6">
                      {item.current_balance}
                    </td>
                    <td className="text-sm px-5 py-6">{item.created_at}</td>
                    <td className="text-sm px-5 py-6">
                      <div className={`text-center rounded-lg py-3 px-3 ${item.status === "Successful"
                        ? "text-[green] bg-[#E9F7EF]"
                        : "text-danger bg-[#e0440326]"
                        }`}>
                        {item.status}
                      </div>
                    </td>
                    <td
                      className="text-sm px-5 py-6"
                      onClick={() => router.push(`disbursements/${item.id}`)}>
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
            title="No Disbursement found"
            subTitle="We couldn't find any disbursements for this account"
            image="/images/send-envelope.svg"
          />
        )}
      </div>
    </Layout>
  );
};

export default DisbursementHistory;
