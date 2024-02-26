import React from "react";
import Layout from "../../components/layout/dashboard-layout";
import DashboardNavbar from "../../components/dashboard/navbar";

const SettlementHistory = ({ title }) => {
  return (
    <Layout pageTitle={title}>
      <div>
        <DashboardNavbar />
        <div>
            <p>SettlementHistory</p>
        </div>
      </div>
    </Layout>
  );
};

export default SettlementHistory;
