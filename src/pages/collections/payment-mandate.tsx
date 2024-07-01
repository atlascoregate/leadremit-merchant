import React from "react";
import Layout from "@/components/layout";
import ComingSoon from "@/components/coming-soon";
import WebPageTitle from "@/components/WebPageTitle";

const PaymentMandate = () => {
  return (
    <Layout pageTitle="Payment Mandate" icon="payment-mandate">
      <WebPageTitle title="Payment Mandate | Sarepay Merchant Portal" />
      <ComingSoon />
    </Layout>
  );
};

export default PaymentMandate;
