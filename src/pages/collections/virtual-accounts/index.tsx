import React, { useState, useEffect, Fragment } from "react";
import Layout from "@/components/layout";
import Table from "@/components/table";
import Image from "next/image";
import Button from "@/components/button";
import Card from "@/components/Card";
import RequestVirtualAccount from "@/components/collections/RequestVirtualAcount";
import { getVirtualAccounts } from "@/services/collections";
import EmptyState from "@/components/EmptyState";
import IconWrapper from "@/components/IconWrapper";
import useClickEvent from "@/stores/useClickEvent";
import { useRouter } from "next/router";
import TableSkeleton from "@/components/TableSkeleton";
import WebPageTitle from "@/components/WebPageTitle";
import { notifyError } from "@/util/utils";

interface AccountProps {
  virtualAccounts: any[];
  isLoading: boolean;
}

const VirtualAccounts = () => {
  const { handleClick } = useClickEvent();
  const [searchInput, setSearchInput] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const router = useRouter();

  const [state, setState] = useState<AccountProps>({
    virtualAccounts: [],
    isLoading: true,
  });

  const fetchVirtualAccounts = async () => {
    try {
      const virtualAccounts = await getVirtualAccounts();
      setState((prevState) => ({
        ...prevState,
        virtualAccounts: [],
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

  const handleParamsChange = (event: any) => {
    setSearchInput(event.target.value);
  };

  const columns = [
    "s/n",
    "account name",
    "account number",
    "bank",
    "type",
    "action",
  ];

  const fetchSearchedVirtualAccounts = async () => {
    const { collections } = await getVirtualAccounts({ search: searchInput });
    setState((prevState) => ({
      ...prevState,
      collectionHistory: collections,
      isLoading: false,
    }));
  };

  useEffect(() => {
    if (searchInput) {
      fetchSearchedVirtualAccounts();
    } else {
      fetchVirtualAccounts();
    }
  }, [searchInput]);

  return (
    <Layout pageTitle="Virtual Accounts" icon="virtual-accounts">
      <WebPageTitle title="Virtual Accounts | Sarepay Merchant Portal" />
      <div className="">
        <h2 className="text-xl font-semibold">Manage Virtual Accounts</h2>
        <p className="text-sm pt-3 pb-5">
          Manage virtual accounts within your company{" "}
        </p>
        {state.isLoading ? (
          <TableSkeleton singleButton />
        ) : state.virtualAccounts.length !== 0 ? (
          <Fragment>
            <Card>
              <div className="flex justify-between pb-5">
                <div className="relative">
                  <input
                    type="text"
                    id="searchInput"
                    name="searchInput"
                    onChange={handleParamsChange}
                    placeholder="Search users by name, email or date"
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

                <Button
                  ariaLabel="settlement button"
                  text="Request an account"
                  onClick={openModal}
                  primary
                  medium
                />
              </div>
              <Table columns={columns} className="mt-7">
                {state.virtualAccounts.map((item: any, index: number) => (
                  <tr
                    key={index}
                    className="border-b last:border-none border-grey-200"
                  >
                    <td className="text-sm px-5 py-6">{index + 1}</td>
                    <td className="text-sm px-5 py-6">
                      {item.account_name || "Nil"}
                    </td>

                    <td className="text-sm px-5 py-6">{item.account_number}</td>
                    <td className="text-sm px-5 py-6">{item.bank}</td>
                    <td className="text-sm px-5 py-6">{item.account_type}</td>

                    <td
                      className="text-sm px-5 py-6"
                      onClick={() => {
                        handleClick(item);
                        router.push(`/collections/virtual-accounts/${item.id}`);
                      }}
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
            title="No Virtual Accounts found"
            subTitle="We couldn't find any virtual accounts"
            image="/images/virtual-acc-empty.svg"
          >
            <Button
              text="Request an account"
              ariaLabel="Add settlement button"
              className="!w-[191px] !h-[48px]"
              onClick={openModal}
              primary
            />
          </EmptyState>
        )}
        <RequestVirtualAccount
          isModalOpen={isModalOpen}
          closeModal={closeModal}
          fetchVirtualAccounts={fetchVirtualAccounts}
        />
      </div>
    </Layout>
  );
};

export default VirtualAccounts;
