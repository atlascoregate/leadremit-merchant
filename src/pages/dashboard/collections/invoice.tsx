import React from "react";
import Layout from "../../../components/layout/dashboard-layout";
import ComingSoon from "@/components/coming-soon";

const Invoice = () => {
  return (
    <Layout pageTitle="Invoice" icon="invoice">
      <ComingSoon/>
    </Layout>
  );
};

export default Invoice;
