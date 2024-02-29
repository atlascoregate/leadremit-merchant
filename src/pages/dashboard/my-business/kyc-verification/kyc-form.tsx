import React, { useState } from "react";
import Layout from "@/components/layout/dashboard-layout";
import DashboardNavbar from "@/components/dashboard/navbar";
import Image from "next/image";
import FloatingLabelInput from "@/components/floating-input";

interface KYCFormProps {
  title: string;
}

const KYCForm: React.FC<KYCFormProps> = ({ title }) => {
  const [value, setValue] = useState('');
  return (
    <Layout pageTitle={title}>
      <div>
        <DashboardNavbar />
        <div className="p-20">
          <p>KYCForm</p>
          <Image
            src="/images/dashboard/green-arrowback.svg"
            alt="Back Arrow"
            width={50}
            height={50}
            priority
          />

<FloatingLabelInput
    name="foo"
    id="foo"
    type="text"
    htmlFor="foo"
    value={value}
    onChange={({ target }) => setValue(target.value)}
  />
        </div>
      </div>
    </Layout>
  );
};

export default KYCForm;
