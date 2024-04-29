import React, { useState } from "react";
import Layout from "@/components/layout/dashboard-layout";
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
    proof_of_address: "",
    note: "",
    director_bvn: "",
    director_nin: "",
    cac_documents: "",
    director_tin: "",
    cac_2_documents: "",
    cac_7_documents: "",
    document_beneficiary_type: "",
    document_beneficiary_file: "",
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const handleFileChange = (file: File, name: string) => {
    setKyc({ ...kyc, [name]: file });
  };
  const handleChange = async (e: any) => {
    setKyc({ ...kyc, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const formData = new FormData();
    Object.entries(kyc).forEach(([key, value]) => {
      formData.append(key, value);
    });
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
              src="/images/dashboard/blue-arrowback.svg"
              alt="Back Arrow"
              width={50}
              height={50}
              priority
            />
          </Link>
          <form onSubmit={handleSubmit}>
            <div className="bg-white p-2 md:m-20  md:p-10 rounded">
              <div className="flex justify-between">
                <FloatingLabelInput
                  name="Business Type"
                  label="Business Type"
                  id="business_type"
                  type="text"
                  htmlFor="business_type"
                  value={kyc.business_type}
                  onChange={handleChange}
                />
                <FloatingLabelInput
                  name="Business Description"
                  label="Business Description"
                  id="business_description"
                  type="text"
                  htmlFor="business_description"
                  value={kyc.business_description}
                  onChange={handleChange}
                />
              </div>
              <div className="flex justify-between">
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
                  label="Director NIN"
                  name="director_nin"
                  id="director_nin"
                  type="director_nin"
                  htmlFor="director_nin"
                  value={kyc.director_nin}
                  onChange={handleChange}
                />
              </div>
              <div className="flex justify-between">
                <FloatingLabelInput
                  label="Document Beneficiary Type"
                  name="document_beneficiary_type"
                  id="document_beneficiary_type"
                  type="text"
                  htmlFor="document_beneficiary_type"
                  value={kyc.document_beneficiary_type}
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
              </div>
                <FloatingLabelInput
                  label="Document Type"
                  name="document_type"
                  id="document_type"
                  type="text"
                  htmlFor="document_type"
                  value={kyc.document_type}
                  onChange={handleChange}
                />
              <UploadComponent
                onFileChange={handleFileChange}
                buttonText="Select File"
                supportedFormats={["JPEG", "PNG", "GIF"]}
                name={"document_file"}
                text="Upload Document File"
              />
              <UploadComponent
                onFileChange={handleFileChange}
                buttonText="Select File"
                supportedFormats={["JPEG", "PNG", "GIF"]}
                name={"cac_documents"}
                text="CAC Documents"
              />
              <UploadComponent
                onFileChange={handleFileChange}
                buttonText="Select File"
                supportedFormats={["JPEG", "PNG", "GIF"]}
                name={"cac_2_documents"}
                text="CAC 2 Documents"
              />
              <UploadComponent
                onFileChange={handleFileChange}
                buttonText="Select File"
                supportedFormats={["JPEG", "PNG", "GIF"]}
                name={"cac_7_documents"}
                text="CAC 7 Documents"
              />
              <UploadComponent
                onFileChange={handleFileChange}
                buttonText="Select File"
                supportedFormats={["JPEG", "PNG", "GIF"]}
                name={"proof_of_address"}
                text="Proof of Address (e.g Utility Bill)"
              />
              <UploadComponent
                onFileChange={handleFileChange}
                buttonText="Select File"
                supportedFormats={["JPEG", "PNG", "GIF"]}
                name={"document_beneficiary_file"}
                text="Document Beneficiary File"
              />
              <FloatingLabelInput
                label="Note"
                name="note"
                id="note"
                type="text-box"
                htmlFor="note"
                value={kyc.note}
                onChange={handleChange}
              />
              <div className="flex justify-center">
                <Button
                  className="w-2/5 text-center text-white mt-5 p-4 rounded sarepayBlue"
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
