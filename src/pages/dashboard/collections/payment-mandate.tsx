import React from "react";
import Layout from "../../../components/layout/dashboard-layout";
import ComingSoon from "@/components/coming-soon";

const PaymentMandate = () => {
  return (
    <Layout pageTitle="Payment Mandate" icon="/images/dashboard/collections/payment-mandate.svg">
      <ComingSoon/>
    </Layout>
  );
};

export default PaymentMandate;
