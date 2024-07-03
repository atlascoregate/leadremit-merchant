import React, { useState, useEffect } from "react";
import Layout from "@/components/layout";
import Image from "next/image";
import FloatingLabelInput from "@/components/floating-input";
import UploadComponent from "../../../components/upload-component";
import Button from "@/components/button";
import { notifyError } from "@/util/utils";
import { useRouter } from "next/router";
import useKyc from "@/stores/useKyc";
import Loader from "@/components/loader";
import WebPageTitle from "@/components/WebPageTitle";
import Card from "@/components/Card";

const KYCForm = () => {
  const router = useRouter();
  const { createKyc } = useKyc();
  const [isLoading, setIsLoading] = useState(false);
  const [kyc, setKyc] = useState({
    business_type: "",
    id_number: "",
    id_type: "",
    dob: "",
    id_file: "",
    proof_of_address: "",
    note: "",
    bvn: "",
    nin: "",
    business_description: "",
    director_nin: "",
    company_business_status: "",
    director_bvn: "",
    document_beneficiary_type: "",
    director_tin: "",
    document_type: "",
    cac_documents: "",
    cac_7_documents: "",
    cac_2_documents: "",
    document_beneficiary_file: "",
    document_file: "",
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isFormValid, setIsFormValid] = useState(false);

  const onFileUpload = (file: string, name: string) => {
    setKyc({ ...kyc, [name]: file });
  };

  const handleChange = (e: any) => {
    e.preventDefault();
    setKyc({ ...kyc, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData();
    const starterKeys: (keyof typeof kyc)[] = [
      "business_type",
      "id_number",
      "id_type",
      "dob",
      "id_file",
      "proof_of_address",
      "note",
      "bvn",
      "nin",
    ];
    const registeredKeys: (keyof typeof kyc)[] = [
      "business_type",
      "document_file",
      "document_beneficiary_file",
      "business_description",
      "director_bvn",
      "cac_documents",
      "director_nin",
      "company_business_status",
      "document_beneficiary_type",
      "director_tin",
      "document_type",
      "cac_7_documents",
      "cac_2_documents",
      "proof_of_address",
      "note",
    ];
    const keys = kyc.business_type === "starter" ? starterKeys : registeredKeys;
    keys.forEach((key) => {
      formData.append(key, kyc[key]);
    });
    try {
      const response = await createKyc(formData);
      router.push({
        pathname: "/your-business/kyc-verification",
      });
    } catch (error) {
      notifyError((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const checkFormValidity = () => {
      const starterKeys: (keyof typeof kyc)[] = [
        "business_type",
        "id_number",
        "id_type",
        "dob",
        "id_file",
        "proof_of_address",
        "note",
        "bvn",
        "nin",
      ];
      const registeredKeys: (keyof typeof kyc)[] = [
        "business_type",
        "document_file",
        "document_beneficiary_file",
        "business_description",
        "director_bvn",
        "cac_documents",
        "director_nin",
        "company_business_status",
        "document_beneficiary_type",
        "director_tin",
        "document_type",
        "cac_7_documents",
        "cac_2_documents",
        "proof_of_address",
        "note",
      ];
      const keys =
        kyc.business_type === "starter" ? starterKeys : registeredKeys;
      const isValid = keys.every((key) => kyc[key] !== "");
      setIsFormValid(isValid);
    };

    checkFormValidity();
  }, [kyc]);

  return (
    <Layout pageTitle="KYC Verification" icon="kyc">
      <WebPageTitle title="Submit KYC Document | Sarepay Merchant Portal" />
      <div>
        <div className="p-2 md:px-20 md:py-8 mt-20 md:mt-2">
          <Image
            src="/images/arrow-back.svg"
            alt="Back Arrow"
            className="cursor-pointer"
            onClick={() => router.back()}
            width={36}
            height={36}
            priority
          />
          <form onSubmit={handleSubmit}>
            <div className="flex justify-center">
              <Card extraPadding>
                <label className="text-sm">Select Business Type</label>
                <select
                  className="h-[60px] px-2 w-full rounded-lg border-[1px] border-[#CAC4D0] focus:border-[#6750A4] focus:outline-none text-sm mb-5"
                  onChange={handleChange}
                  name="business_type"
                  value={kyc.business_type}
                >
                  <option value="">--Select--</option>
                  <option value="starter">Starter</option>
                  <option value="registered">Registered</option>
                </select>

                {kyc.business_type === "starter" && (
                  <div className="flex flex-wrap">
                    <div className="w-full md:w-1/2 md:pr-2 mb-4 md:mb-0">
                      <FloatingLabelInput
                        label="ID Number"
                        name="id_number"
                        id="id_number"
                        type="number"
                        htmlFor="id_number"
                        value={kyc.id_number}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="w-full md:w-1/2">
                      <FloatingLabelInput
                        label="ID Type"
                        name="id_type"
                        id="id_type"
                        type="text"
                        htmlFor="id_type"
                        value={kyc.id_type}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="w-full md:w-1/2 pr-2">
                      <FloatingLabelInput
                        label="DOB"
                        name="dob"
                        id="dob"
                        type="date"
                        htmlFor="dob"
                        value={kyc.dob}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="w-full md:w-1/2">
                      <FloatingLabelInput
                        label="ID File"
                        name="id_file"
                        id="id_file"
                        type="text"
                        htmlFor="id_file"
                        value={kyc.id_file}
                        onChange={handleChange}
                      />
                    </div>
                    <FloatingLabelInput
                      label="BVN"
                      name="bvn"
                      id="bvn"
                      type="number"
                      htmlFor="bvn"
                      value={kyc.bvn}
                      onChange={handleChange}
                    />
                    <FloatingLabelInput
                      label="NIN"
                      name="nin"
                      id="nin"
                      type="number"
                      htmlFor="nin"
                      value={kyc.nin}
                      onChange={handleChange}
                    />
                    <div className="w-full">
                      <UploadComponent
                        onFileUpload={onFileUpload}
                        buttonText="Select File"
                        supportedFormats={["JPEG", "PNG", "GIF"]}
                        name="proof_of_address"
                        text="Proof of Address (e.g Utility Bill)"
                      />
                    </div>
                    <FloatingLabelInput
                      label="Note"
                      name="note"
                      id="note"
                      type="text-box"
                      htmlFor="note"
                      value={kyc.note}
                      onChange={handleChange}
                    />
                  </div>
                )}

                {kyc.business_type === "registered" && (
                  <div className="flex flex-wrap">
                    <div className="w-full md:w-1/2 md:pr-2 mb-4 md:mb-0">
                      <FloatingLabelInput
                        label="Business Description"
                        name="business_description"
                        id="business_description"
                        type="text"
                        htmlFor="business_description"
                        value={kyc.business_description}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="w-full md:w-1/2">
                      <FloatingLabelInput
                        label="Director BVN"
                        name="director_bvn"
                        id="director_bvn"
                        type="number"
                        htmlFor="director_bvn"
                        value={kyc.director_bvn}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="w-full md:w-1/2 md:pr-2 mb-4 md:mb-0">
                      <FloatingLabelInput
                        label="Director NIN"
                        name="director_nin"
                        id="director_nin"
                        type="number"
                        htmlFor="director_nin"
                        value={kyc.director_nin}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="w-full md:w-1/2 md:pr-2 mb-4 md:mb-0">
                      <FloatingLabelInput
                        label="Company Business Status"
                        name="company_business_status"
                        id="company_business_status"
                        type="text"
                        htmlFor="company_business_status"
                        value={kyc.company_business_status}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="w-full md:w-1/2 md:pr-2 mb-4 md:mb-0">
                      <FloatingLabelInput
                        label="Document Beneficiary Type"
                        name="document_beneficiary_type"
                        id="document_beneficiary_type"
                        type="text"
                        htmlFor="document_beneficiary_type"
                        value={kyc.document_beneficiary_type}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="w-full md:w-1/2 md:pr-2 mb-4 md:mb-0">
                      <FloatingLabelInput
                        label="Director TIN"
                        name="director_tin"
                        id="director_tin"
                        type="number"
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

                    <div className="w-full md:w-1/2 pr-2">
                      <UploadComponent
                        onFileUpload={onFileUpload}
                        buttonText="Select File"
                        supportedFormats={["JPEG", "PNG", "GIF"]}
                        name="document_file"
                        text="Upload Document File"
                      />
                    </div>
                    <div className="w-full md:w-1/2">
                      <UploadComponent
                        onFileUpload={onFileUpload}
                        buttonText="Select File"
                        supportedFormats={["JPEG", "PNG", "GIF"]}
                        name="cac_documents"
                        text="CAC Documents"
                      />
                    </div>
                    <div className="w-full md:w-1/2 pr-2">
                      <UploadComponent
                        onFileUpload={onFileUpload}
                        buttonText="Select File"
                        supportedFormats={["JPEG", "PNG", "GIF"]}
                        name="cac_2_documents"
                        text="CAC 2 Documents"
                      />
                    </div>
                    <div className="w-full md:w-1/2">
                      <UploadComponent
                        onFileUpload={onFileUpload}
                        buttonText="Select File"
                        supportedFormats={["JPEG", "PNG", "GIF"]}
                        name="cac_7_documents"
                        text="CAC 7 Documents"
                      />
                    </div>
                    <div className="w-full md:w-1/2 pr-2">
                      <UploadComponent
                        onFileUpload={onFileUpload}
                        buttonText="Select File"
                        supportedFormats={["JPEG", "PNG", "GIF"]}
                        name="proof_of_address"
                        text="Proof Of Address"
                      />
                    </div>
                    <div className="w-full md:w-1/2">
                      <UploadComponent
                        onFileUpload={onFileUpload}
                        buttonText="Select File"
                        supportedFormats={["JPEG", "PNG", "GIF"]}
                        name="document_beneficiary_file"
                        text="Document Beneficiary File"
                      />
                    </div>
                    <div className="w-full">
                      <FloatingLabelInput
                        label="Note"
                        name="note"
                        id="note"
                        type="text-box"
                        htmlFor="note"
                        value={kyc.note}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                )}
                <div className="flex justify-center">
                  <Button
                    text={isLoading ? <Loader /> : "Save"}
                    ariaLabel="Save Button"
                    disabled={!isFormValid || isLoading}
                    primary
                  />
                </div>
              </Card>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default KYCForm;
