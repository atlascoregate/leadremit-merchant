import React from "react";
import Layout from "../../components/layout/dashboard-layout";
import DashboardNavbar from "../../components/dashboard/navbar";

const Ecommerce = ({ title }) => {
  return (
    <Layout pageTitle={title}>
      <div>
        <DashboardNavbar />
        <div>
            <p>Ecommerce</p>
        </div>
      </div>
    </Layout>
  );
};

export default Ecommerce;
