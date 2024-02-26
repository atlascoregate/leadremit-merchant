import React from "react";
import Layout from "../../components/layout/dashboard-layout";
import DashboardNavbar from "../../components/dashboard/navbar";

interface SubAccountsProps {
  title: string;
}

const SubAccounts: React.FC<SubAccountsProps> = ({ title }) => {
  return (
    <Layout pageTitle={title}>
      <div>
        <DashboardNavbar />
        <div>
          <p>SubAccounts</p>
        </div>
      </div>
    </Layout>
  );
};

export default SubAccounts;
