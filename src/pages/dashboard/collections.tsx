import React from "react";
import Layout from "../../components/layout/dashboard-layout";
import DashboardNavbar from "../../components/dashboard/navbar";

interface CollectionsProps {
  title: string;
}

const Collections: React.FC<CollectionsProps> = ({ title }) => {
  return (
    <Layout pageTitle={title}>
      <div>
        <DashboardNavbar />
        <div>
          <p>Collections</p>
        </div>
      </div>
    </Layout>
  );
};

export default Collections;
