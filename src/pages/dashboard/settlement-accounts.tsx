import React from "react";
import Layout from "../../components/layout/dashboard-layout";
import DashboardNavbar from "../../components/dashboard/navbar";

interface SettlementAccountsProps {
  title: string;
}

const SettlementAccounts: React.FC<SettlementAccountsProps> = ({ title }) => {
  return (
    <Layout pageTitle={title}>
      <div>
        <DashboardNavbar />
        <div>
          <p>SettlementAccounts</p>
        </div>
      </div>
    </Layout>
  );
};

export default SettlementAccounts;
