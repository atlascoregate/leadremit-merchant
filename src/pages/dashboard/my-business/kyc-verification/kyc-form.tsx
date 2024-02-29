import React, { useState } from "react";
import Layout from "@/components/layout/dashboard-layout";
import DashboardNavbar from "@/components/dashboard/navbar";
import Image from "next/image";
import FloatingLabelInput from "@/components/floating-input";
import UploadComponent from "../../../../components/upload-component";
import Button from "@/components/button";
import Link from "next/link";

interface KYCFormProps {
  title: string;
}

const KYCForm: React.FC<KYCFormProps> = ({ title }) => {
  const [value, setValue] = useState("");
  const handleFileChange = (file: File) => {
    console.log("Selected file:", file);
  };
  return (
    <Layout pageTitle={title}>
      <div>
        <DashboardNavbar />
        <div className="px-20 py-8 overflow-scroll">
          <Link href="/dashboard/my-business/kyc-verification">
            <Image
              src="/images/dashboard/green-arrowback.svg"
              alt="Back Arrow"
              width={50}
              height={50}
              priority
            />
          </Link>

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
            <UploadComponent onFileChange={handleFileChange} />
            <FloatingLabelInput
              name="Description"
              id="description"
              type="text"
              htmlFor="description"
              value={value}
              onChange={({ target }) => setValue(target.value)}
            />
            <Link href="/dashboard/my-business/kyc-verification">
              <Button
                className="w-4/5 text-center text-white mt-5 p-3 rounded signIn-font"
                text="Save"
                ariaLabel="Save Button"
              />
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default KYCForm;
