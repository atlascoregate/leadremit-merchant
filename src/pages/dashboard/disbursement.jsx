import React from "react";
import Layout from "../../components/layout/dashboard-layout";
import DashboardNavbar from "../../components/dashboard/navbar";

const Disbursement = ({ title }) => {
  return (
    <Layout pageTitle={title}>
      <div>
        <DashboardNavbar />
        <div>
            <p>Disbursement</p>
        </div>
      </div>
    </Layout>
  );
};

export default Disbursement;
