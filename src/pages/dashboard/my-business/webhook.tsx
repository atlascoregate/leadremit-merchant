import React, { useState } from "react";
import Layout from "../../../components/layout/dashboard-layout";
import DashboardNavbar from "../../../components/dashboard/navbar";
import Checkbox from "@/components/checkbox";

interface WebhookProps {
  title: string;
}

const Webhook: React.FC<WebhookProps> = ({ title }) => {
  const [isCheckedPEP, setIsCheckedPEP] = useState<boolean>(false);
  const [isCheckedConsent, setIsCheckedConsent] = useState<boolean>(false);

  const handleCheckboxPEPChange = (checked: boolean) => {
    setIsCheckedPEP(checked);
  };

  const handleCheckboxConsentChange = (checked: boolean) => {
    setIsCheckedConsent(checked);
  };
  return (
    <Layout pageTitle={title}>
      <div>
        <DashboardNavbar />
        <div className="m-28 bg-white p-28">
        <Checkbox
            label="Enable Webhook"
            checked={isCheckedPEP}
            onChange={handleCheckboxPEPChange}
          />

          <p>Set Webhook</p>
        </div>
      </div>
    </Layout>
  );
};

export default Webhook;
