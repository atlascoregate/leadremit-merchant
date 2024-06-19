import React, { useState } from "react";
import Layout from "../../../components/layout/dashboard-layout";
import Checkbox from "@/components/checkbox";
import Image from "next/image";
import ComingSoon from "@/components/coming-soon";
import DashboardLayout from "../../../components/layout/dashboard-layout";


const Webhook = () => {
  const [isCheckedPEP, setIsCheckedPEP] = useState<boolean>(false);
  const [isCheckedConsent, setIsCheckedConsent] = useState<boolean>(false);

  const handleCheckboxPEPChange = (checked: boolean) => {
    setIsCheckedPEP(checked);
  };

  const handleCheckboxConsentChange = (checked: boolean) => {
    setIsCheckedConsent(checked);
  };
  return (
    <DashboardLayout pageTitle="Webhook" icon="webhook">
      <ComingSoon/>
    </DashboardLayout>
  );
};

export default Webhook;
