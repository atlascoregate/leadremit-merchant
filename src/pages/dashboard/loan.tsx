import React from "react";
import Layout from "../../components/layout/dashboard-layout";
import ComingSoon from "@/components/coming-soon";


const Loan = () => {
  return (
    <Layout pageTitle="Loan" icon="loans">
      <ComingSoon/>
    </Layout>
  );
};

export default Loan;
