import React, { useState } from "react";
import Layout from "@/components/layout/dashboard-layout";
import DashboardNavbar from "@/components/dashboard/navbar";
import Image from "next/image";
import FloatingLabelInput from "@/components/floating-input";

interface KYCFormProps {
  title: string;
}

const KYCForm: React.FC<KYCFormProps> = ({ title }) => {
  const [value, setValue] = useState("");
  return (
    <Layout pageTitle={title}>
      <div>
        <DashboardNavbar />
        <div className="px-20 py-8">
          <div>
            <Image
              src="/images/dashboard/green-arrowback.svg"
              alt="Back Arrow"
              width={50}
              height={50}
              priority
            />
          </div>

          <div className="bg-white m-20  p-10 mt-10 rounded">
            <FloatingLabelInput
              name="Starter Business"
              id="starterBusiness"
              type="text"
              htmlFor="starterBusiness"
              value={value}
              onChange={({ target }) => setValue(target.value)}
            />
            <FloatingLabelInput
              name="Business Name"
              id="businessName"
              type="text"
              htmlFor="businessName"
              value={value}
              onChange={({ target }) => setValue(target.value)}
            />
            <FloatingLabelInput
              name="Document Type"
              id="documentType"
              type="text"
              htmlFor="documentType"
              value={value}
              onChange={({ target }) => setValue(target.value)}
            />
            <FloatingLabelInput
              name="Document Number"
              id="documentNumber"
              type="text"
              htmlFor="documentNumber"
              value={value}
              onChange={({ target }) => setValue(target.value)}
            />
            <FloatingLabelInput
              name="Description"
              id="description"
              type="text"
              htmlFor="description"
              value={value}
              onChange={({ target }) => setValue(target.value)}
            />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default KYCForm;
