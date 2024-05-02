import React, { SetStateAction, Dispatch } from "react";
import Image from "next/image";
import Card from "@/components/Card";
import CollectionDetails from "./CollectionDetails";

interface SettlementCollectionsProps {
  selectedItem: any;
  state: any;
  setState: Dispatch<SetStateAction<any>>;
}

const SettlementCollections: React.FC<SettlementCollectionsProps> = ({
  selectedItem,
  state,
  setState,
}) => {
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
        <h2 className="text-2xl">Collection Info</h2>

        <div className="border border-grey-200 rounded-xl mt-5 p-9">
          <div className="flex justify-around gap-20">
            <CollectionDetails
              key1="Amount"
              value1={selectedItem.amount}
              key2="Balance Before"
              value2={selectedItem.balance_before}
              key3="Value Date"
              value3={selectedItem.created_at}
              key4="Session ID"
              value4={selectedItem.session_id}
              key5="RRN"
              value5={selectedItem.rrn || "Nil"}
            />

            <CollectionDetails
              key1="Fees Charged"
              value1={selectedItem.charge}
              key2="Balance After"
              value2={selectedItem.balance_after || "Nil"}
              key3="Amount Spent"
              value3={selectedItem.net_amount}
              key4="IP Address"
              value4={selectedItem.ip_address || "Nil"}
              key5="STAN"
              value5={selectedItem.stan || "Nil"}
            />

            <CollectionDetails
              key1="Transaction Date"
              value1={selectedItem.created_at}
              key2="Transaction Ref"
              value2={selectedItem.settlement_reference}
              key3="Amount Received"
              value3={selectedItem.amount}
              key4="Initiated By"
              value4={selectedItem.initiated_by || "Nil"}
            />

            <CollectionDetails
              key1="Transaction Status"
              value1={selectedItem.status}
              key2="Tag"
              value2={selectedItem.tag || "Nil"}
              key3="Transaction Time"
              value3={selectedItem.created_at}
            />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SettlementCollections;
