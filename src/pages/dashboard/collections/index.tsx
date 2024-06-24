import React, { useState, useEffect, Fragment } from "react";
import Layout from "@/components/layout/dashboard-layout";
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
import useAuthentication from "@/stores/useAuthentication";
import TableSkeleton from "@/components/TableSkeleton";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { copyToClipboard } from "@/util/utils";

interface AccountProps {
  collectionHistory: any[];
  isLoading: boolean;
  showCollections: boolean;
}

const CollectionHistory = () => {
  const { selectedItem, handleClick } = useClickEvent();
  const { user } = useAuthentication();

  const {
    filterCollectionHistory,
    initiateFilter,
    showFilter,
    toggleFilter,
    handleLoaderVisibility,
    getCollectiontHistoryLoading,
  } = useFilter();

  const [state, setState] = useState<AccountProps>({
    collectionHistory: [],
    isLoading: true,
    showCollections: false,
  });

  useEffect(() => {
    if (initiateFilter) {
      fetchFilteredCollections();
    } else {
      fetchCollectionHistory();
    }
  }, []);

  const fetchCollectionHistory = async () => {
    handleLoaderVisibility(true);

    const collectionHistory = await getCollectionHistory();
    setState({ ...state, collectionHistory, isLoading: false });
    handleLoaderVisibility(false);
  };

  const fetchFilteredCollections = async () => {
    const { collections } = await filterCollectionHistory();
    setState({ ...state, collectionHistory: collections, isLoading: false });
  };

  const handleActionClick = (item: any) => {
    handleClick(item);
    setState({ ...state, showCollections: true });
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
    "",
  ];

  return (
    <Layout pageTitle="Collections History" icon="collection-history">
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

              <TableSkeleton noHeaders />
            </Fragment>
          ) : state.collectionHistory.length !== 0 ? (
            <Fragment>
              <Card className="w-[477px] !rounded-xl">
                <span className="font-semibold text-sm uppercase">Bank:</span>
                &nbsp;
                <span className="font-normal text-sm uppercase">
                  {user?.account_details?.bank_name}
                </span>
                <div className="flex justify-between mt-16">
                  <ul>
                    <li className="uppercase text-xs font-semibold leading-8">
                      account name:
                    </li>
                    <li className="font-normal text-sm">
                      {user?.account_details?.account_name}
                    </li>
                  </ul>

                  <ul>
                    <li className="uppercase text-xs font-semibold leading-8">
                      account number:
                    </li>
                    <li className="font-normal text-sm flex items-center gap-2">
                      {user?.account_details?.account_number}
                      <span
                        onClick={() =>
                          copyToClipboard(user?.account_details?.account_number)
                        }
                      >
                        <Image
                          src="/images/dashboard/copy.svg"
                          className="cursor-pointer"
                          alt="Copy Icon"
                          width={24}
                          height={24}
                        />
                      </span>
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
                  {state.collectionHistory.map((item: any, index: number) => (
                    <tr
                      key={index}
                      className="border-b last:border-none border-grey-200"
                    >
                      <td className="text-sm px-5 py-6">{index + 1}</td>
                      <td className="text-sm px-5 py-6">
                        {item.reference || "N/A"}
                      </td>
                      <td className="text-sm px-5 py-6">
                        {item.processing_fee}
                      </td>
                      <td className="text-sm px-5 py-6">{item.amount}</td>
                      <td className="text-sm px-5 py-6">
                        {item.balance_before}
                      </td>

                      <td className="text-sm px-5 py-6">
                        {item.current_balance}
                      </td>
                      <td className="text-sm px-5 py-6">{item.created_at}</td>
                      <td className="text-sm px-5 py-6">{item.status}</td>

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
