import { getMandateHistory } from "@/services/collections";
import { useRouter } from "next/router";
import { useEffect, useState, Fragment } from "react";
import WebPageTitle from "@/components/WebPageTitle";
import Card from "@/components/Card";
import EmptyState from "@/components/EmptyState";
import TableSkeleton from "@/components/TableSkeleton";
import Layout from "@/components/layout";
import CollectionDetails from "@/components/collections/CollectionDetails";

export default function MandateHistoryPage() {
  const router = useRouter();
  const { id } = router.query;
  const [history, setHistory] = useState<any[]>([]);
  const [mandateDetails, setMandateDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        const response = await getMandateHistory(Number(id));

        const transactions = response.data.mandate_transactions || [];
        setHistory(transactions);

        const mandateData = transactions.length > 0 ? transactions[0] : null;

        setMandateDetails(mandateData);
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

      {loading ? (
        <TableSkeleton />
      ) : mandateDetails ? (
        <Fragment>
          <Card className="!px-7 !pb-20">
            <h2 className="text-2xl">Payment Mandate</h2>

            <div className="border border-grey-200 rounded-xl mt-5 p-9">
              <div className="flex justify-around gap-20">
                <CollectionDetails
                  key1="ID"
                  value1={mandateDetails.id || id}
                  key2="Reference"
                  value2={mandateDetails.reference || "N/A"}
                  key3="Customer Reference"
                  value3={mandateDetails.customer_reference || "N/A"}
                  key4="Amount"
                  value4={mandateDetails.amount || "N/A"}
                  key5="Processing Fee"
                  value5={mandateDetails.processing_fee || "N/A"}
                />

                <CollectionDetails
                  key1="Session ID"
                  value1={mandateDetails.session_id || "N/A"}
                  key2="Net Amount"
                  value2={mandateDetails.net_amount || "N/A"}
                  key3="Balance Before"
                  value3={mandateDetails.balance_before || "N/A"}
                  key4="Current Balance"
                  value4={mandateDetails.current_balance || "N/A"}
                  key5="Recipient Account Name"
                  value5={mandateDetails.recipent_account_name || "N/A"}
                />

                <CollectionDetails
                  key1="Recipient Account Number"
                  value1={mandateDetails.recipient_account_number || "N/A"}
                  key2="Recipient Bank"
                  value2={mandateDetails.recipient_bank || "N/A"}
                  key3="Created At"
                  value3={mandateDetails.created_at || "N/A"}
                  key4="Value Date"
                  value4={mandateDetails.value_date || "N/A"}
                />

                <CollectionDetails
                  key1="Sender Name"
                  value1={mandateDetails.sender?.sender_name || "N/A"}
                  key2="Sender Bank Code"
                  value2={mandateDetails.sender?.sender_bank_code || "N/A"}
                  key3="Sender Account Number"
                  value3={mandateDetails.sender?.sender_account_number || "N/A"}
                  key4="Channel"
                  value4={mandateDetails.channel || "N/A"}
                  key5=""
                  value5=""
                />
              </div>
            </div>
            <div className="mt-6 flex items-center gap-2">
              <span className="font-semibold">Status:</span>
              <span
                className={`px-3 py-1 rounded-lg font-medium ${
                  mandateDetails.status?.toLowerCase() === "successful"
                    ? "bg-green-100 text-green-700"
                    : mandateDetails.status?.toLowerCase() === "failed"
                    ? "bg-red-100 text-red-700"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {mandateDetails.status || "N/A"}
              </span>
            </div>
          </Card>
        </Fragment>
      ) : (
        <EmptyState
          title="No mandate details found"
          subTitle="We couldn't find details for this mandate"
          image="/images/dashboard/collections/paymentMandateEmpty.svg"
        />
      )}
    </Layout>
  );
}
