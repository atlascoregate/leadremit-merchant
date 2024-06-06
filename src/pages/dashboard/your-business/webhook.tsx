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
    <DashboardLayout pageTitle="Webhook" icon="/images/dashboard/your-business/webhook.svg">
      <ComingSoon/>
      {/* <div>
        <div className="m-2 lg:m-10 bg-white p-10 rounded mt-2">
          <Checkbox
            label="Enable Webhook"
            checked={isCheckedPEP}
            onChange={handleCheckboxPEPChange}
            className="openSansRegular text-sm"
          />


          <div className="flex w-full mt-5 rounded">
            <div className="bg-[#F5F8FA] p-2 ralewayRegular text-[#164988]">URL</div>
            <div className="w-4/5	p-2 bg-gray-100">https://zapier.com/blog/what-are-webhooks/</div>
            <div className="p-2 bg-[#F5F8FA]">
              <Image
                src="/images/dashboard/copy.svg"
                alt="Copy and Paste Image"
                width={35}
                height={35}
                priority
              />
            </div>
          </div>

          <p className="mt-20 text-right openSansRegular text-sm">Set Webhook</p>
        </div>
      </div> */}
    </DashboardLayout>
  );
};

export default Webhook;
