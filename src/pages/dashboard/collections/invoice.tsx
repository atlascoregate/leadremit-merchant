import React from "react";
import Layout from "../../../components/layout/dashboard-layout";
import ComingSoon from "@/components/coming-soon";

const Invoice = () => {
  return (
    <Layout pageTitle="Invoice" icon="/images/dashboard/collections/invoice.svg">
      <ComingSoon/>
    </Layout>
  );
};

export default Invoice;
