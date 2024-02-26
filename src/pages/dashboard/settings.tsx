import React from "react";
import Layout from "../../components/layout/dashboard-layout";
import DashboardNavbar from "../../components/dashboard/navbar";

interface SettingsProps {
  title: string;
}

const Settings: React.FC<SettingsProps> = ({ title }) => {
  return (
    <Layout pageTitle={title}>
      <div>
        <DashboardNavbar />
        <div>
          <p>Settings</p>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;
