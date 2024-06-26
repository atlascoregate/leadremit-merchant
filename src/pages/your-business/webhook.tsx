import React, { useState } from "react";
import Layout from "@/components/layout";
import Checkbox from "@/components/checkbox";
import Image from "next/image";
import ComingSoon from "@/components/coming-soon";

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
    <Layout pageTitle="Webhook" icon="webhook">
      <ComingSoon />
    </Layout>
  );
};

export default Webhook;
