import React from "react";
import Layout from "../../components/layout/dashboard-layout";
import DashboardNavbar from "../../components/dashboard/navbar";

interface WebhookProps {
  title: string;
}

const Webhook: React.FC<WebhookProps> = ({ title }) => {
  return (
    <Layout pageTitle={title}>
      <div>
        <DashboardNavbar />
        <div>
          <p>Webhook</p>
        </div>
      </div>
    </Layout>
  );
};

export default Webhook;
