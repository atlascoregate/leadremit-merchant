import React, { useState, useEffect, Fragment } from "react";
import Layout from "@/components/layout/dashboard-layout";
import Card from "@/components/Card";
import Filter from "@/components/Filter";
import IconWrapper from "@/components/IconWrapper";
import Modal from "@/components/modal";
import Dropdown from "@/components/Dropdown";
import { paymentLinksAnalytics } from "@/util/mockData";
import Image from "next/image";
import { numberWithCommas, copyToClipboard, colorText } from "@/util/utils";
import { getPaymentLinks } from "@/services/collections";
import Button from "@/components/button";
import Table from "@/components/table";
import AddPaymentLink from "@/components/collections/AddPaymentLink";
import EmptyState from "@/components/EmptyState";
import Link from "next/link";

interface paymentLinksProps {
  paymentLinks: any[];
  isLoading: boolean;
  showDropdown: boolean;
  dropdownIndex: null | number;
  showFilter: boolean;
}

const columns = ["title", "amount", "status", "link", "date", "action"];

const PaymentLinks = () => {
  const [state, setState] = useState<paymentLinksProps>({
    paymentLinks: [],
    isLoading: true,
    showDropdown: false,
    dropdownIndex: null,
    showFilter: false,
  });

  useEffect(() => {
    fetchPaymentLinks();
  }, []);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const fetchPaymentLinks = async () => {
    const paymentLinks = await getPaymentLinks();
    setState({ ...state, paymentLinks, isLoading: false });
  };

  const handleDropdownToggle = (index: number | null) => {
    setState({
      ...state,
      dropdownIndex: state.dropdownIndex === index ? null : index,
    });
  };

  const closeDropdown = () => {
    setState({
      ...state,
      dropdownIndex: null,
      showFilter: false
    });
  }

  return (
    <Layout
      pageTitle="Payment Links"
      icon="/images/dashboard/collections/payment-links.svg"
    >
      {state.isLoading ? (
        <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-white opacity-75 z-50"></div>
      ) : state.paymentLinks.length !== 0 ? (
        <Fragment>
          <div className="grid grid-cols-3 gap-5">
            {paymentLinksAnalytics.map((item: any, index: number) => (
              <Card key={index}>
                <div className="flex justify-between items-center gap-2">
                  <span className="font-semibold text-2xl">
                    {numberWithCommas(item.count)}
                  </span>
                  <Image
                    src={item.icon}
                    alt="Image 1"
                    width={26}
                    height={26}
                    priority
                  />
                </div>

                <div className="flex flex-col mt-10 text-sm leading-[25px]">
                  <span className="uppercase">{item.title}</span>
                </div>
              </Card>
            ))}
          </div>
          <Card className="mt-10">
            <div className="flex justify-between pb-5">
              <div className="flex gap-3">
                <Button
                  ariaLabel="Filter button"
                  text="Filter"
                  className="!w-24 !h-10"
                  onClick={() =>
                    setState({ ...state, showFilter: !state.showFilter })
                  }
                  plain
                />
                <Button
                  ariaLabel="Export button"
                  text="Export"
                  className="!w-24 !h-10"
                  plain
                />
              </div>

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

              <Link href="/dashboard/collections/payment-links/create">
                <Button
                  ariaLabel="Create Link"
                  text="Create Payment Link"
                  className="!w-44 !h-10"
                  primary
                />
              </Link>
            </div>

            <Dropdown onOpen={state.showFilter} onClose={closeDropdown}>
              <Filter />
            </Dropdown>

            <Table columns={columns} className="mt-7">
              {state.paymentLinks.map((item: any, index: number) => (
                <tr
                  key={index}
                  className="border-b last:border-none border-grey-200"
                >
                  <td className="text-sm px-5 py-6">{item.title}</td>
                  <td className="text-sm px-5 py-6">{item.amount}</td>
                  <td className="text-sm px-5 py-6">
                    <div
                      className={`text-center rounded-lg py-1 px-0 ${colorText(
                        item.status,
                        true
                      )}`}
                    >
                      {item.status === 1 ? "Active" : "Disabled"}
                    </div>
                  </td>
                  <td className="flex items-center gap-1 text-sm px-5 py-6 text-primary ">
                    <Link href={item?.meta?.redirect_url || ""}>
                      {item?.meta?.redirect_url}
                    </Link>
                    {item?.meta?.redirect_url && (
                      <span
                        onClick={() =>
                          copyToClipboard(item?.meta?.redirect_url)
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
                    )}
                  </td>
                  <td className="text-sm px-5 py-6">{item.created_at}</td>
                  <td
                    className="text-sm px-5 py-6"
                    onClick={() => handleDropdownToggle(index)}
                  >
                    <Image
                      src="/images/dashboard/collections/more.svg"
                      className="cursor-pointer"
                      alt="More Icon"
                      width={4}
                      height={16}
                    />

                    <div className="relative">
                      <Dropdown
                        onOpen={state.dropdownIndex === index}
                        onClose={closeDropdown}
                      >
                        <ul className="list-none p-0">
                          <li className="flex items-center gap-2 pb-5 hover:text-primary">
                            <IconWrapper src="/images/dashboard/collections/disable.svg" width={14} height={14} alt="Disable icon" />
                            <span>Disable</span>
                          </li>
                          <li className="flex items-center gap-2 pb-5 hover:text-primary">
                          <IconWrapper src="/images/dashboard/collections/transaction.svg" width={14} height={14} alt="Transaction icon" />
                            <span>Transactions</span>
                          </li>
                          <li className="flex items-center gap-2 hover:text-primary">
                          <IconWrapper src="/images/dashboard/collections/edit.svg" width={14} height={14} alt="Edit icon" />
                            <span>Edit</span>
                          </li>
                        </ul>
                      </Dropdown>
                    </div>
                  </td>
                </tr>
              ))}
            </Table>
          </Card>
          <Modal isOpen={isModalOpen} onClose={closeModal}>
            <AddPaymentLink />
          </Modal>
        </Fragment>
      ) : (
        <EmptyState
          title="No Payment Links found"
          subTitle="We couldn't find any payment links to this account"
          image="/images/dashboard/collections/payment-links-empty.svg"
        />
      )}
    </Layout>
  );
};

export default PaymentLinks;
