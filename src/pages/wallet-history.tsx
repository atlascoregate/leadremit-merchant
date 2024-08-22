import React, { useState, useEffect, Fragment } from "react";
import Layout from "@/components/layout";
import Table from "@/components/table";
import Card from "@/components/Card";
import { getWalletHistory } from "@/services/transaction";
import EmptyState from "@/components/EmptyState";
import TableSkeleton from "@/components/TableSkeleton";
import WebPageTitle from "@/components/WebPageTitle";

interface HistoryProps {
  history: any[];
  isLoading: boolean;
}
const WalletHistory = () => {
  const [state, setState] = useState<HistoryProps>({
    history: [],
    isLoading: true,
  });

  const fetchWalletHistory = async () => {
    const history = await getWalletHistory();

    console.log(history);

    setState((prevState) => ({
      ...prevState,
      history,
      isLoading: false,
    }));
  };

  const columns = [
    "s/n",
    "reference",
    "amount",
    "balance type",
    "previous balance",
    "current balance",
    "previous ledger balance",
    "current ledger balance",
    "previous locked balance",
    "current locked balance",
    "created at",
    "transaction type",
    "status",
    "description",
  ];

  useEffect(() => {
    fetchWalletHistory();
  }, []);

  return (
    <Layout pageTitle="Wallet History" icon="settlement-accounts">
      <WebPageTitle title="Wallet History | Sarepay Merchant Portal" />
      <div className="">
        <h2 className="text-xl font-semibold">Manage Wallet History</h2>
        <p className="text-sm pt-3 pb-5">
          Manage wallet history within your company
        </p>
        {state.isLoading ? (
          <TableSkeleton singleButton />
        ) : state.history.length !== 0 ? (
          <Fragment>
            <Card>
              <div className="flex md:justify-end pb-5"></div>
              <Table columns={columns} className="mt-7">
                {state.history.map((item: any, index: number) => {
                  const activeItem = item.status === "Active";
                  return (
                    <tr
                      key={index}
                      className="border-b last:border-none border-grey-200"
                    >
                      <td className="text-sm px-5 py-6">{index + 1}</td>
                      <td className="text-sm px-5 py-6">
                        {item.transaction_reference}
                      </td>
                      <td className="text-sm px-5 py-6">{item.amount}</td>
                      <td className="text-sm px-5 py-6">{item.balance_type}</td>

                      <td className="text-sm px-5 py-6">
                        {item.previous_balance}
                      </td>
                      <td className="text-sm px-5 py-6">
                        {item.current_balance}
                      </td>

                      <td className="text-sm px-5 py-6">
                        {item.previous_ledger_balance}
                      </td>
                      <td className="text-sm px-5 py-6">
                        {item.current_ledger_balance}
                      </td>

                      <td className="text-sm px-5 py-6">
                        {item.previous_locked_balance}
                      </td>
                      <td className="text-sm px-5 py-6">
                        {item.current_locked_balance}
                      </td>

                      <td className="text-sm px-5 py-6">{item.created_at}</td>
                      <td className="text-sm px-5 py-6">
                        {item.transaction_type}
                      </td>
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
                      <td className="text-sm px-5 py-6">{item.description}</td>
                    </tr>
                  );
                })}
              </Table>
            </Card>
          </Fragment>
        ) : (
          <EmptyState
            title="No Wallet History found"
            subTitle="We couldn't find any wallet history to this account"
            image="/images/dashboard/disbursement/disbursement-empty-state.svg"
          ></EmptyState>
        )}
      </div>
    </Layout>
  );
};

export default WalletHistory;
