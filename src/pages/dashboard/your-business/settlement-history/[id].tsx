import React, { useState, useEffect, Fragment, useContext } from "react";
import Layout from "@/components/layout/dashboard-layout";
import Table from "@/components/table";
import Image from "next/image";
import Button from "@/components/button";
import Card from "@/components/Card";
import {
  getSettlementBreakdown,
} from "@/services/transaction";
import { useRouter } from "next/router";
import EmptyState from "@/components/EmptyState";
import { SharedStateContext } from "@/context/sharedState";

interface HistoryProps {
  transactions: any[];
  isLoading: boolean;
}

const SettlementBreakdown = () => {
  const router = useRouter();
  const { setSettlementId } = useContext(SharedStateContext)!.sharedState;

  const { id } = router.query;

  const [state, setState] = useState<HistoryProps>({
    transactions: [],
    isLoading: true,
  });

  useEffect(() => {
    fetchSettlementBreakdown();
  }, []);

  const fetchSettlementBreakdown = async () => {
    const transactions = await getSettlementBreakdown(id);
    setState({ ...state, transactions, isLoading: false });
  };

  const columns = [
    "s/n",
    "total amount",
    "account number",
    "bank code",
    "settlement reference",
    "sub account",
    "status",
    "date created",
    "date updated",
    "action",
  ];

  return (
    <Layout pageTitle="Settlement Breakdown" icon="/images/dashboard/logout.svg">
      <div className="pt-5">
        <Image src="/images/arrow-back.svg" className="cursor-pointer" width={36} height={36} onClick={() => router.back()} alt="back icon" />
        <h2 className="text-xl pt-5 font-semibold">Manage Settlement Breakdown</h2>
        <p className="text-sm pt-3 pb-5">
          Manage settlement breakdown within your company
        </p>
        <Card>
          {state.isLoading ? (
            <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-white opacity-75 z-50"></div>
          ) : state.transactions.length !== 0 ? (
            <Fragment>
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
              <Table columns={columns} className="mt-7">
                {state.transactions.map((item: any, index: number) => (
                  <tr key={index} className="border-b last:border-none border-grey-200">
                    <td className="text-sm px-5 py-6">{index + 1}</td>
                    <td className="text-sm px-5 py-6">{item.amount}</td>
                    <td className="text-sm px-5 py-6">{item.account_number}</td>
                    <td className="text-sm px-5 py-6">{item.bank_name}</td>
                    <td className="text-sm px-5 py-6">{item.settlement_reference}</td>
                    <td className="text-sm px-5 py-6">{item.subaccount}</td>
                    <td className="text-sm px-5 py-6">{item.status}</td>
                    <td className="text-sm px-5 py-6">{item.created_at}</td>
                    <td className="text-sm px-5 py-6">{item.completed_at}</td>
                    <td
                      className="text-sm px-5 py-6"
                      onClick={() => {
                        router.push(
                          `/dashboard/your-business/settlement-history/transaction/${item.id}`
                        );
                        setSettlementId(item.id);
                      }
                    }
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
            </Fragment>
          ) : (
            <EmptyState
              title="No Settlement History Breakdown"
              subTitle="We couldn't find any settlement breakdown to this account"
              image="/images/history.svg"
            />
          )}
        </Card>
      </div>
    </Layout>
  );
};

export default SettlementBreakdown;
