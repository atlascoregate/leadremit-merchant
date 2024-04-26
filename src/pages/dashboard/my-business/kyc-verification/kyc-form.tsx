import React, { useState } from "react";
import Layout from "@/components/layout/dashboard-layout";
import DashboardNavbar from "@/components/dashboard/navbar";
import Image from "next/image";
import FloatingLabelInput from "@/components/floating-input";
import UploadComponent from "../../../../components/upload-component";
import Button from "@/components/button";
import Link from "next/link";
import Notify from "@/util/notify";
import { useRouter } from "next/router";
import useKyc from "@/stores/useKyc";

const KYCForm = () => {
  const router = useRouter();
  const { createKyc, createKycLoading } = useKyc();

  const [kyc, setKyc] = useState({
    business_type: "",
    business_description: "",
    document_type: "",
    document_file: "",
    note: "",
    director_bvn: "",
    proof_of_address: "",
    director_nin: "",
    director_tin: "",
    bvn_nin: "",
    cac_documents: "",
    cac_2_documents: "",
    cac_7_documents: "",
    document_beneficiary_type: "",
    document_beneficiary_file: "",

  });


  const [selectedFile, setSelectedFile] = useState<File | null>(null);


  const handleFileChange = (file: File) => {
    setSelectedFile(file);

  };
  const handleChange = async (e: any) => {
    setKyc({ ...kyc, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('business_type', "");
    formData.append('business_description', "");
    formData.append('document_type', "");
    formData.append('document_file', "");
    formData.append('note', "");
    formData.append('director_bvn', "");
    formData.append('proof_of_address', "");
    formData.append('director_nin', "");
    formData.append('director_tin', "");
    formData.append('bvn_nin', "");
    formData.append('cac_documents', "");
    formData.append('cac_2_documents', "");
    formData.append('cac_7_documents', "");
    formData.append('document_beneficiary_type', "");
    formData.append('document_beneficiary_file', "");
    try {
      const response = await createKyc(formData);
      if (response.ok) {
        const data = await response.json();
        Notify.success(data.message);
        router.push({
          pathname: "/dashboard/my-business/kyc-verification",
        });
      } else {
        const errorData = await response.json();
        Notify.error(errorData.message);
      }
    } catch (error) {
      Notify.error((error as Error).message);
    }

  };

  return (
    <Layout pageTitle="KYC Verification" icon="/images/dashboard/kyc-verification.svg">
      <div>
        <div className="p-2 md:px-20 md:py-8 mt-20 md:mt-2">
          <Link href="/dashboard/my-business/kyc-verification">
            <Image
              src="/images/dashboard/green-arrowback.svg"
              alt="Back Arrow"
              width={50}
              height={50}
              priority
            />
          </Link>
          <form onSubmit={handleSubmit}>
            <div className="bg-white p-2 md:m-20  md:p-10 mt-10 rounded">
              <FloatingLabelInput
                name="business_type"
                label="Business Type"
                id="business_type"
                type="text"
                htmlFor="business_type"
                value={kyc.business_type}
                onChange={handleChange}
              />
              <FloatingLabelInput
                name="document_type"
                label="Business Name"
                id="document_type"
                type="text"
                htmlFor="document_type"
                value={kyc.document_type}
                onChange={handleChange}
              />
              <FloatingLabelInput
                label="Note"
                name="note"
                id="note"
                type="text"
                htmlFor="note"
                value={kyc.note}
                onChange={handleChange}
              />
              <FloatingLabelInput
                label="Director BVN"
                name="director_bvn"
                id="director_bvn"
                type="text"
                htmlFor="director_bvn"
                value={kyc.director_bvn}
                onChange={handleChange}
              />
              <FloatingLabelInput
                label="Director TIN"
                name="director_tin"
                id="director_tin"
                type="text"
                htmlFor="director_tin"
                value={kyc.director_tin}
                onChange={handleChange}
              />
              <FloatingLabelInput
                label="Director NIN"
                name="director_nin"
                id="director_nin"
                type="director_nin"
                htmlFor="director_nin"
                value={kyc.director_nin}
                onChange={handleChange}
              />
              <UploadComponent
                onFileChange={handleFileChange}
                buttonText="Select File"
                supportedFormats={["JPEG", "PNG", "GIF"]}
              />
              <FloatingLabelInput
                label="Business Description"
                name="business_description"
                id="business_description"
                type="text"
                htmlFor="business_description"
                value={kyc.business_description}
                onChange={handleChange}
              />
              <div className="flex justify-center w-full">
                <Button
                  className="w-4/5 text-center text-white mt-5 p-3 rounded sarepayBlue"
                  text="Save"
                  ariaLabel="Save Button"
                />
              </div>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default KYCForm;
