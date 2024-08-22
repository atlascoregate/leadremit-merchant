import React, { SetStateAction, Dispatch, useState } from "react";
import Image from "next/image";
import Card from "@/components/Card";
import CollectionDetails from "./collections/CollectionDetails";
import Button from "./button";
import Modal from "./modal";
import { repushNotification } from "@/services/collections";
import { notifyError, notifySuccess } from "@/util/utils";
import Loader from "./loader";

interface SettlementCollectionsProps {
  selectedItem: any;
  state: any;
  setState: Dispatch<SetStateAction<any>>;
  forCollections?: boolean;
}

const TransactionDetails: React.FC<SettlementCollectionsProps> = ({
  selectedItem,
  state,
  setState,
  forCollections,
}) => {
  const {
    status,
    amount,
    balance_before,
    created_at,
    reference,
    session_id,
    rrn,
    charge,
    current_balance,
    net_amount,
    value_date,
    processing_fee,
    sender_name,
    settlement_reference,
    ip_address,
    initiated_by,
    stan,
    tag,
  } = selectedItem || {};

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleRepushNotification = async () => {
    setIsLoading(true);
    try {
      const response = await repushNotification(selectedItem.id);
      console.log(response);
      // @ts-ignore
      notifySuccess(response.message);
    } catch (error: any) {
      notifyError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-5">
      <Image
        src="/images/arrow-back.svg"
        className="cursor-pointer pb-10"
        width={36}
        height={36}
        onClick={() => setState({ ...state, showCollections: false })}
        alt="back icon"
      />
      <Card className="!px-7 !pb-20">
        <h2 className="text-2xl">
          {forCollections ? "Collection Info" : "Settlement Info"}
        </h2>

        <div className="border border-grey-200 rounded-xl mt-5 p-9">
          {forCollections ? (
            <>
              <div className="flex justify-around gap-20">
                <CollectionDetails
                  key1="Amount Sent"
                  value1={amount}
                  key2="Balance Before"
                  value2={balance_before}
                  key3="Date Created"
                  value3={created_at}
                  key4="Transaction Reference"
                  value4={reference || "N/A"}
                />

                <CollectionDetails
                  key1="Sender Name"
                  value1={sender_name || "N/A"}
                  key2="Balance After"
                  value2={current_balance}
                  key3="Value Date"
                  value3={value_date}
                  key4="Fees Charged"
                  value4={processing_fee}
                />

                <CollectionDetails
                  key1="Transaction Status"
                  value1={status}
                  key2="Session ID"
                  value2={session_id || "N/A"}
                  key3="Transaction Time"
                  value3={created_at}
                />
              </div>

              <div className="flex items-center gap-4 mt-7">
                <Button
                  text="View transaction meta"
                  ariaLabel="View trx button"
                  onClick={openModal}
                  plain
                  medium
                />
                <Button
                  text={isLoading ? <Loader /> : "Re-push notification"}
                  ariaLabel="Repush notification button"
                  onClick={handleRepushNotification}
                  disabled={isLoading}
                  primary
                  medium
                />
              </div>
            </>
          ) : (
            <div className="flex justify-around gap-20">
              <CollectionDetails
                key1="Amount"
                value1={amount}
                key2="Balance Before"
                value2={balance_before}
                key3="Value Date"
                value3={created_at}
                key4="Session ID"
                value4={session_id || "N/A"}
                key5="RRN"
                value5={rrn || "N/A"}
              />

              <CollectionDetails
                key1="Fees Charged"
                value1={charge}
                key2="Balance After"
                value2={current_balance}
                key3="Amount Spent"
                value3={net_amount}
                key4="IP Address"
                value4={ip_address || "N/A"}
                key5="STAN"
                value5={stan || "N/A"}
              />

              <CollectionDetails
                key1="Transaction Date"
                value1={created_at}
                key2="Transaction Ref"
                value2={settlement_reference}
                key3="Amount Received"
                value3={amount}
                key4="Initiated By"
                value4={initiated_by || "N/A"}
              />

              <CollectionDetails
                key1="Transaction Status"
                value1={status}
                key2="Tag"
                value2={tag || "N/A"}
                key3="Transaction Time"
                value3={created_at}
              />
            </div>
          )}
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <div>
          <pre>{JSON.stringify(selectedItem.metadata, null, 2)}</pre>
        </div>
      </Modal>
    </div>
  );
};

export default TransactionDetails;
