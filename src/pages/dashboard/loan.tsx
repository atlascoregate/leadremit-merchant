import React from "react";
import Layout from "../../components/layout/dashboard-layout";
import DashboardNavbar from "../../components/dashboard/navbar";

interface LoanProps {
  title: string;
}

const Loan: React.FC<LoanProps> = ({ title }) => {
  return (
    <Layout pageTitle={title}>
      <div>
        <DashboardNavbar />
        <div>
          <p>Loan</p>
        </div>
      </div>
    </Layout>
  );
};

export default Loan;
