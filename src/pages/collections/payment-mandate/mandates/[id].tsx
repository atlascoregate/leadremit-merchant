import { getMandateHistory } from "@/services/collections";
import { useRouter } from "next/router";
import { useEffect, useState, Fragment } from "react";
import WebPageTitle from "@/components/WebPageTitle";
import Card from "@/components/Card";
import EmptyState from "@/components/EmptyState";
import TableSkeleton from "@/components/TableSkeleton";
import Layout from "@/components/layout";
import Table from "@/components/table";
import Image from "next/image";

export default function MandateHistoryPage() {
  const router = useRouter();
  const { id } = router.query;
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        const response = await getMandateHistory(Number(id));

        const transactions = response.data.mandate_transactions || [];
        setHistory(transactions);
      } catch (err) {
        console.error("API Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  return (
    <Layout pageTitle="Mandate History" icon="payment-mandate">
      <WebPageTitle title={`Mandate History | Sarepay Merchant Portal`} />

      <div className="mt-5">
        <Image
          src="/images/arrow-back.svg"
          className="cursor-pointer"
          width={36}
          height={36}
          onClick={() => router.back()}
          alt="back icon"
        />
      </div>

      <div className="mt-5">
        <h2 className="text-xl font-semibold">Manage Mandate History</h2>
        <p className="text-sm pt-3 pb-5">
          Review all transactions for this payment mandate
        </p>
      </div>

      {loading ? (
        <TableSkeleton />
      ) : history && history.length > 0 ? (
        <Fragment>
          <Card className="mt-5">
            <Table
              columns={[
                "s/n",
                "session id",
                "reference",
                "net amount",
                "sender name",
                "sender account number",
                "bank code",
                "value date",
              ]}
              className="mt-2"
            >
              {history.map((item: any, index: number) => (
                <tr key={item.id ?? index} className="border-b last:border-none border-grey-200">
                  <td className="text-sm px-5 py-6">{index + 1}</td>
                  <td className="text-sm px-5 py-6">{item.session_id || "N/A"}</td>
                  <td className="text-sm px-5 py-6">{item.reference || "N/A"}</td>
                  <td className="text-sm px-5 py-6">{item.net_amount || "N/A"}</td>
                  <td className="text-sm px-5 py-6">{item.sender?.sender_name || item.sender_name || "N/A"}</td>
                  <td className="text-sm px-5 py-6">{item.sender?.sender_account_number || "N/A"}</td>
                  <td className="text-sm px-5 py-6">{item.sender?.sender_bank_code || "N/A"}</td>
                  <td className="text-sm px-5 py-6">{item.value_date || "N/A"}</td>
                </tr>
              ))}
            </Table>
          </Card>
        </Fragment>
      ) : (
        <EmptyState
          title="No mandate history found"
          subTitle="We couldn't find any transactions for this mandate"
          image="/images/dashboard/collections/paymentMandateEmpty.svg"
        />
      )}
    </Layout>
  );
}
