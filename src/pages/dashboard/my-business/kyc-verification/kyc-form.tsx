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
    business_name: "",
    id_number: "",
    id_type: "",
    dob: "",
    id_file: "",
    proof_of_address: "",
    business_description: "",
    bvn_nin: ""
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
    if (!kyc.business_type || !kyc.bvn_nin) {
      Notify.error("Required");

    } else {
      const payload = {
        business_type: kyc.business_type,
        business_name: kyc.business_name,
        id_number: kyc.id_number,
        id_type: kyc.id_type,
        dob: kyc.dob,
        id_file: kyc.id_file,
        proof_of_address: kyc.proof_of_address,
        business_description: kyc.business_description,
        bvn_nin: kyc.bvn_nin
      };
      try {
        const response = await createKyc(payload);
        Notify.success(response.message);
        router.push({
          pathname: "/dashboard/my-business/kyc-verification",
        });
      } catch (error) {
        Notify.error((error as Error).message)
      }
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
              name="business_name"
              label="Business Name"
              id="business_name"
              type="text"
              htmlFor="business_name"
              value={kyc.business_name}
              onChange={handleChange}
            />
            <FloatingLabelInput
             label="ID Number"
              name="id_number"
              id="id_number"
              type="text"
              htmlFor="id_number"
              value={kyc.id_number}
              onChange={handleChange}
            />
            <FloatingLabelInput
             label="ID Type"
              name="id_type"
              id="id_type"
              type="text"
              htmlFor="id_type"
              value={kyc.id_type}
              onChange={handleChange}
            />
            <FloatingLabelInput
             label="DOB"
              name="dob"
              id="dob"
              type="text"
              htmlFor="dob"
              value={kyc.dob}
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
            <FloatingLabelInput
             label="BVN NIN"
              name="bvn_nin"
              id="bvn_nin"
              type="text"
              htmlFor="bvn_nin"
              value={kyc.bvn_nin}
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
