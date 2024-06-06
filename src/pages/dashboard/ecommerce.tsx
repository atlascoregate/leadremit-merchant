import React from "react";
import Layout from "../../components/layout/dashboard-layout";
import ComingSoon from "@/components/coming-soon";

const Ecommerce = () => {
  return (
    <Layout pageTitle="E-commerce" icon="/images/dashboard/ecommerce.svg">
      <ComingSoon/>
    </Layout>
  );
};

export default Ecommerce;
