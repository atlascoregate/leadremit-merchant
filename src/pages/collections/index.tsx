import React, { useState, useEffect, Fragment, useCallback } from "react";
import Layout from "@/components/layout";
import Table from "@/components/table";
import Image from "next/image";
import IconWrapper from "@/components/IconWrapper";
import Card from "@/components/Card";
import { getCollectionHistory } from "@/services/collections";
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
import { copyToClipboard, notifyError } from "@/util/utils";
import { getBankDetails } from "@/services/user";
import Icon from "@/components/icon";
import WebPageTitle from "@/components/WebPageTitle";

interface BankDetails {
  bank_name: string;
  account_name: string;
  account_number: string;
}

interface CollectionsProps {
  collectionHistory: any[];
  isLoading: boolean;
  showCollections: boolean;
  bankDetails: BankDetails;
}

const CollectionHistory = () => {
  const { selectedItem, handleClick } = useClickEvent();
  const [searchInput, setSearchInput] = useState('');

  const {
    filterCollectionHistory,
    showFilter,
    toggleFilter,
    handleLoaderVisibility,
    getCollectiontHistoryLoading,
  } = useFilter();

  const [state, setState] = useState<CollectionsProps>({
    collectionHistory: [],
    isLoading: true,
    showCollections: false,
    bankDetails: {
      bank_name: "",
      account_name: "",
      account_number: "",
    },
  });

  useEffect(() => {
    fetchBankDetails();
  }, []);

  const fetchCollectionHistory = useCallback(async () => {
    handleLoaderVisibility(true);

    try {
      const collectionHistory = await getCollectionHistory();
      setState((prevState) => ({
        ...prevState,
        collectionHistory,
        isLoading: false,
      }));
      handleLoaderVisibility(false);
    } catch (error: any) {
      notifyError(error.message);
    } finally {
      handleLoaderVisibility(false);
      setState((prevState) => ({
        ...prevState,
        isLoading: false,
      }));
    }
  }, [handleLoaderVisibility]);

  const fetchFilteredCollections = async () => {
    const { collections } = await filterCollectionHistory();
    setState((prevState) => ({
      ...prevState,
      collectionHistory: collections,
      isLoading: false,
    }));
  };

  const fetchBankDetails = async () => {
    try {
      const bankDetails = await getBankDetails();
      setState((prevState) => ({
        ...prevState,
        bankDetails,
        isLoading: false,
      }));
    } catch (error) {}
  };

  const handleActionClick = (item: any) => {
    handleClick(item);
    setState({ ...state, showCollections: true });
  };

  const handleParamsChange = (event: any) => {
    setSearchInput(event.target.value);
  };

  const fetchSearchedCollections = async () => {
    const { collections } = await getCollectionHistory({ search: searchInput });
    setState((prevState) => ({
      ...prevState,
      collectionHistory: collections,
      isLoading: false,
    }));
  };

  useEffect(() => {
    if (searchInput) {
      fetchSearchedCollections();
    } else {
      fetchCollectionHistory();
    }
  }, [searchInput]);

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

  return (
    <Layout pageTitle="Collections History" icon="collection-history">
      <WebPageTitle title="Collections History | Sarepay Merchant Portal" />
      {state.showCollections ? (
        <TransactionDetails
          selectedItem={selectedItem}
          setState={setState}
          state={state}
          forCollections
        />
      ) : (
        <div>
          {state.isLoading || getCollectiontHistoryLoading ? (
            <Fragment>
              <Card className="w-[477px] mb-7">
                <div className="flex justify-start items-center">
                  <span className="block w-[130px] rounded-lg pb-1">
                    <Skeleton className="h-2.5" />
                  </span>
                </div>

                <div className="flex justify-between mt-16">
                  <span className="block pb-1 w-[120px] rounded-lg">
                    <Skeleton className="h-2.5" />
                    <Skeleton className="h-2.5" width={80} />
                  </span>
                  <span className="block pb-1 w-[120px] rounded-lg">
                    <Skeleton className="h-2.5" />
                    <Skeleton className="h-2.5" width={80} />
                  </span>
                </div>
              </Card>

              <TableSkeleton />
            </Fragment>
          ) : state?.collectionHistory?.length !== 0 ? (
            <Fragment>
              <Card className="w-[477px] !rounded-xl">
                <span className="font-semibold text-sm uppercase">Bank:</span>
                &nbsp;
                <span className="font-normal text-sm uppercase">
                  {state.bankDetails?.bank_name}
                </span>
                <div className="flex justify-between mt-16">
                  <ul>
                    <li className="uppercase text-xs font-semibold leading-8">
                      account name:
                    </li>
                    <li className="font-normal text-sm">
                      {state.bankDetails?.account_name}
                    </li>
                  </ul>

                  <ul>
                    <li className="uppercase text-xs font-semibold leading-8">
                      account number:
                    </li>
                    <li className="font-normal text-sm flex items-center gap-2">
                      {state.bankDetails?.account_number}
                      <Icon
                        name="copy"
                        size="15"
                        className="cursor-pointer"
                        onClick={() =>
                          copyToClipboard(state.bankDetails?.account_number)
                        }
                      />
                    </li>
                  </ul>
                </div>
              </Card>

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
                  <Dropdown onOpen={showFilter} onClose={toggleFilter}>
                    <Filter
                      filterCallback={fetchFilteredCollections}
                      resetCallback={fetchCollectionHistory}
                    />
                  </Dropdown>
                </div>

                <Table columns={columns} className="mt-7">
                  {state?.collectionHistory?.map((item: any, index: number) => (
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
                      <td className="text-xs px-5 py-6">
                        <div
                          className={`text-center rounded-lg py-1 px-3 ${
                            item.status === "Successful"
                              ? "text-success bg-[#E9F7EF]"
                              : "text-danger bg-[#e0440326]"
                          }`}
                        >
                          {item.status}
                        </div>
                      </td>

                      <td
                        className="text-sm px-5 py-6"
                        onClick={() => handleActionClick(item)}
                      >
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
              title="No Collections found"
              subTitle="We couldn't find any collections for this account"
              image="/images/send-envelope.svg"
            />
          )}
        </div>
      )}
    </Layout>
  );
};

export default CollectionHistory;
