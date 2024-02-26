import React from "react";
import Layout from "../../components/layout/dashboard-layout";
import DashboardNavbar from "../../components/dashboard/navbar";

interface DisbursementProps {
  title: string;
}

const Disbursement: React.FC<DisbursementProps> = ({ title }) => {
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
