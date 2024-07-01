import React, { useEffect } from "react";
import Layout from "@/components/layout";
import useDisbursement from "@/stores/useDisbursement";
import { useRouter } from "next/router";
import Image from "next/image";
import { notifySuccess, notifyError, copyToClipboard } from "@/util/utils";
import WebPageTitle from "@/components/WebPageTitle";

const DisbursementDetails = () => {
  const { viewDisbursement, disbursements_details } = useDisbursement();
  const router = useRouter();
  const { id } = router.query;

    const getDisbursementDetails = async () => {
        try {
            const response = await viewDisbursement(id);
        } catch (error) {
            notifyError((error as Error).message)
        }
    };

  useEffect(() => {
    getDisbursementDetails();
  }, []);
  return (
    <Layout pageTitle="Disbursement Details" icon="disbursement">
      <WebPageTitle title="Disbursement Breakdown | Sarepay Merchant Portal" />
      <div>
        <div>
          <Image
            src="/images/arrow-back.svg"
            className="cursor-pointer pb-10"
            width={36}
            height={36}
            onClick={() => router.back()}
            alt="back icon"
          />
        </div>
                <div className="lg:mx-20 lg:my-10 bg-white rounded p-10">
                    <h6 className="text-2xl font-bold">Transaction Information</h6>
                    <div className="rounded-md mt-5 border-[#8C8C8C1A] border-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-3 gap-4">

                        <div className="p-4"> <p className="text-[#8C8C8C] text-sm">Transaction Date</p>
                            <h6 className="font-bold">{disbursements_details?.created_at || "N/A"}</h6></div>

                        <div className="p-4"><p className="text-[#8C8C8C] text-sm">Merchant Name</p>
                            <h6 className="font-bold">{disbursements_details?.recipient.recipient_account_number || "N/A"}</h6></div>

                        <div className="p-4"> <p className="text-[#8C8C8C] text-sm">Transaction Status</p>
                            <h6 className="font-bold">{disbursements_details?.status || "N/A"}</h6></div>

                        <div className="p-4">  <p className="text-[#8C8C8C] text-sm">Amount Sent</p>
                            <h6 className="font-bold">{disbursements_details?.amount || "N/A"}</h6></div>

                        <div className="p-4">  <p className="text-[#8C8C8C] text-sm">Payment Destination</p>
                            <h6 className="font-bold">{disbursements_details?.recipient.recipient_name || "N/A"}</h6></div>

                        <div className="p-4"> <p className="text-[#8C8C8C] text-sm">Fee Charged - Source</p>
                            <h6 className="font-bold">{disbursements_details?.processing_fee || "N/A"}</h6></div>

                        <div className="p-4"> <p className="text-[#8C8C8C] text-sm">Balance After</p>
                            <h6 className="font-bold">{disbursements_details?.current_balance || "N/A"}</h6></div>

                        <div className="p-4">   <p className="text-[#8C8C8C] text-sm">Inititated By</p>
                            <h6 className="font-bold">{disbursements_details?.sender || "N/A"}</h6></div>

                        <div className="p-4"> <p className="text-[#8C8C8C] text-sm">Balance Before</p>
                            <h6 className="font-bold">{disbursements_details?.balance_before || "N/A"}</h6></div>

                        <div className="p-4"> <p className="text-[#8C8C8C] text-sm">Narration</p>
                            <h6 className="font-bold">{disbursements_details?.recipient.narration || "N/A"}</h6></div>

                        <div className="p-4"> <p className="text-[#8C8C8C] text-sm">Value Date</p>
                            <h6 className="font-bold">{disbursements_details?.value_date || "N/A"}</h6></div>

                        <div className="p-4"> <p className="text-[#8C8C8C] text-sm">Transaction Reference</p>
                            <h6 className="flex font-bold">{disbursements_details?.reference || "N/A"}<Image
                                src="/images/dashboard/copy.svg"
                                className="cursor-pointer"
                                onClick={() => copyToClipboard(disbursements_details?.reference)}
                                alt="Copy Icon"
                                width={15}
                                height={15}
                            /></h6></div>
                    </div>
                </div>
            </div>

            <div className="p-4">
              <p className="text-[#8C8C8C] text-sm">Merchant Name</p>
              <h6 className="">
                {disbursements_details?.recipient.recipient_account_number}
              </h6>
            </div>

            <div className="p-4">
              {" "}
              <p className="text-[#8C8C8C] text-sm">Transaction Status</p>
              <h6 className="">{disbursements_details?.status}</h6>
            </div>

            <div className="p-4">
              {" "}
              <p className="text-[#8C8C8C] text-sm">Amount Sent</p>
              <h6 className="">{disbursements_details?.amount}</h6>
            </div>

            <div className="p-4">
              {" "}
              <p className="text-[#8C8C8C] text-sm">Payment Destination</p>
              <h6 className="">
                {disbursements_details?.recipient.recipient_name}
              </h6>
            </div>

            <div className="p-4">
              {" "}
              <p className="text-[#8C8C8C] text-sm">Fee Charged - Source</p>
              <h6 className="">{disbursements_details?.processing_fee}</h6>
            </div>

            <div className="p-4">
              {" "}
              <p className="text-[#8C8C8C] text-sm">Balance After</p>
              <h6 className="">{disbursements_details?.current_balance}</h6>
            </div>

            <div className="p-4">
              {" "}
              <p className="text-[#8C8C8C] text-sm">Inititated By</p>
              <h6 className="">{disbursements_details?.sender}</h6>
            </div>

            <div className="p-4">
              {" "}
              <p className="text-[#8C8C8C] text-sm">Balance Before</p>
              <h6 className="">{disbursements_details?.balance_before}</h6>
            </div>

            <div className="p-4">
              {" "}
              <p className="text-[#8C8C8C] text-sm">Narration</p>
              <h6 className="">{disbursements_details?.recipient.narration}</h6>
            </div>

            <div className="p-4">
              {" "}
              <p className="text-[#8C8C8C] text-sm">Value Date</p>
              <h6 className="">{disbursements_details?.value_date}</h6>
            </div>

            <div className="p-4">
              <p className="text-[#8C8C8C] text-sm">Transaction Reference</p>
              <h6 className="">
                {disbursements_details?.reference}
                <Image
                  src="/images/dashboard/copy.svg"
                  className="cursor-pointer"
                  onClick={() =>
                    copyToClipboard(disbursements_details?.reference)
                  }
                  alt="Copy Icon"
                  width={24}
                  height={24}
                />
              </h6>
            </div>        
    </Layout>
  );
};

export default DisbursementDetails;
