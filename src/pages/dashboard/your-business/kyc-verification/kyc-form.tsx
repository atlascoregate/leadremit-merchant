import React, { useState } from "react";
import DashboardLayout from "@/components/layout/dashboard-layout";
import Image from "next/image";
import FloatingLabelInput from "@/components/floating-input";
import UploadComponent from "../../../../components/upload-component";
import Button from "@/components/button";
import { notifyError, notifySuccess } from "@/util/utils";
import { useRouter } from "next/router";
import useKyc from "@/stores/useKyc";
const KYCForm = () => {
    const router = useRouter();
    const { createKyc, createKycLoading } = useKyc();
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
        director_bvn: "",
        document_beneficiary_type: "",
        director_tin: "",
        document_type: "",
        cac_7_documents: ""
    });
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const onFileUpload = (file: string, name: string) => {
        setKyc({ ...kyc, [name]: file });
    };
    const handleChange = async (e: any) => {
        e.preventDefault();
        setKyc({ ...kyc, [e.target.name]: e.target.value });
    };
    const handleSubmit = async (e: any) => {
        e.preventDefault();
        const formData = new FormData();
        Object.entries(kyc).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                formData.append(key, value)
            }
        });
        try {
            const response = await createKyc(formData);
            if (response.ok) {
                const data = await response.json();
                notifySuccess(data.message);
                router.push({
                    pathname: "/dashboard/your-business/kyc-verification",
                });
            } else {
                const errorData = await response.json();
                notifyError(errorData.message);
            }
        } catch (error) {
          notifyError((error as Error).message);
        }
    };
    return (
        <DashboardLayout pageTitle="KYC Verification" icon="/images/dashboard/your-business/business-bag.svg">
        <div>
                <div className="p-2 md:px-20 md:py-8 mt-20 md:mt-2">
                    <Image src="/images/arrow-back.svg" alt="Back Arrow" className="cursor-pointer" onClick={() => router.back()} width={60} height={60} priority />
                    <form onSubmit={handleSubmit}>
                        <div className="bg-white p-2 md:m-20  md:p-10 rounded">
                            <FloatingLabelInput label="Business Type" name="business_type" id="business_type" type="text" htmlFor="business_type" value={kyc.business_type} onChange={handleChange} />
                            {kyc.business_type === "starter" ? (
                                <div className="space-y-4">
                                    <div className="flex flex-wrap space-x-4">
                                        <FloatingLabelInput label="ID Number" name="id_number" id="id_number" type="text" htmlFor="id_number" value={kyc.id_number} onChange={handleChange} className="flex-1 min-w-[200px]" />
                                        <FloatingLabelInput label="ID Type" name="id_type" id="id_type" type="text" htmlFor="id_type" value={kyc.id_type} onChange={handleChange} className="flex-1 min-w-[200px]" />
                                    </div>
                                    <div className="flex flex-wrap space-x-4">
                                        <FloatingLabelInput label="DOB" name="dob" id="dob" type="date" htmlFor="dob" value={kyc.dob} onChange={handleChange} className="flex-1 min-w-[200px]" />
                                        <FloatingLabelInput label="ID File" name="id_file" id="id_file" type="text" htmlFor="id_file" value={kyc.id_file} onChange={handleChange} className="flex-1 min-w-[200px]" />
                                    </div>
                                    <div className="flex flex-wrap space-x-4">
                                        <FloatingLabelInput label="BVN" name="bvn" id="bvn" type="text" htmlFor="bvn" value={kyc.bvn} onChange={handleChange} className="flex-1 min-w-[200px]" />
                                        <FloatingLabelInput label="NIN" name="nin" id="nin" type="text" htmlFor="nin" value={kyc.nin} onChange={handleChange} className="flex-1 min-w-[200px]" />
                                    </div>
                                    <div className="flex flex-wrap space-x-4">
                                        <UploadComponent onFileUpload={onFileUpload} buttonText="Select File" supportedFormats={["JPEG", "PNG", "GIF"]} name={"proof_of_address"} text="Proof of Address (e.g Utility Bill)" className="flex-1 min-w-[200px]" />
                                    </div>
                                    <div className="flex flex-wrap space-x-4">
                                        <FloatingLabelInput label="Note" name="note" id="note" type="text-box" htmlFor="note" value={kyc.note} onChange={handleChange} className="flex-1 min-w-[200px]" />
                                    </div>
                                </div>

                            ) : null}
                            {kyc.business_type === "registered" ? (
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
                                    <div className="w-full md:w-1/2 md:pl-2">
                                        <FloatingLabelInput
                                            label="Director BVN"
                                            name="director_bvn"
                                            id="director_bvn"
                                            type="text"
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
                                            type="director_nin"
                                            htmlFor="director_nin"
                                            value={kyc.director_nin}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="w-full md:w-1/2 md:pl-2">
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
                                            type="text"
                                            htmlFor="director_tin"
                                            value={kyc.director_tin}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="w-full md:w-1/2 md:pl-2">
                                        <FloatingLabelInput
                                            label="Document Type"
                                            name="document_type"
                                            id="document_type"
                                            type="text"
                                            htmlFor="document_type"
                                            value={kyc.document_type}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    
                                        <UploadComponent onFileUpload={onFileUpload} buttonText="Select File" supportedFormats={["JPEG", "PNG", "GIF"]} name={"document_file"} text="Upload Document File" />
                                 
                                   
                                        <UploadComponent onFileUpload={onFileUpload} buttonText="Select File" supportedFormats={["JPEG", "PNG", "GIF"]} name={"cac_documents"} text="CAC Documents" />
                                   
                                  
                                        <UploadComponent onFileUpload={onFileUpload} buttonText="Select File" supportedFormats={["JPEG", "PNG", "GIF"]} name={"cac_2_documents"} text="CAC 2 Documents" />
                                  
                                        <UploadComponent onFileUpload={onFileUpload} buttonText="Select File" supportedFormats={["JPEG", "PNG", "GIF"]} name={"cac_7_documents"} text="CAC 7 Documents" />
                                  
                                        <UploadComponent onFileUpload={onFileUpload} buttonText="Select File" supportedFormats={["JPEG", "PNG", "GIF"]} name={"proof_of_address"} text="Proof Of Address" />
                                   
                                        <UploadComponent onFileUpload={onFileUpload} buttonText="Select File" supportedFormats={["JPEG", "PNG", "GIF"]} name={"document_beneficiary_file"} text="Document Beneficiary File" />
                                  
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



                            ) : null}
                            <div className="flex justify-center">
                                <Button className="!w-2/5 mt-5" text="Save" ariaLabel="Save Button" primary />
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </DashboardLayout>
    );
};
export default KYCForm;