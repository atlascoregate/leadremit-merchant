import Button from "@/components/button";
import { useRouter } from "next/router";
import * as Yup from "yup";
import { notifyError, notifySuccess } from "@/util/utils";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import FloatingLabelInput from "@/components/floating-input";
import Loader from "@/components/loader";
import WebPageTitle from "@/components/WebPageTitle";
import useKyc from "@/stores/useKyc";
import Layout from "@/components/layout";
import Image from "next/image";
import UploadComponent from "@/components/upload-component";
import Card from "@/components/Card";

const KYCPage: React.FC = () => {
  const router = useRouter();
  const { createKyc } = useKyc();
  const [isLoading, setIsLoading] = useState(false);

  const starterSchema = Yup.object().shape({
    business_type: Yup.string().required("Business Type is required!"),
    id_number: Yup.string().required("ID Number is required!"),
    id_type: Yup.string().required("ID Type is required!"),
    dob: Yup.string().required("Date Of Birth is required!"),
    id_file: Yup.string().required("ID File is required!"),
    proof_of_address: Yup.string().required("Proof Of Address is required!"),
    note: Yup.string().required("Note is required!"),
    bvn: Yup.string().required("BVN is required!"),
    nin: Yup.string().required("NIN is required!"),
  });

  const registeredSchema = Yup.object().shape({
    business_type: Yup.string().required("Business Type is required!"),
    proof_of_address: Yup.string().required("Proof Of Address is required!"),
    note: Yup.string().required("Note is required!"),
    business_description: Yup.string().required("Business Description is required!"),
    director_nin: Yup.string().required("Director NIN is required!"),
    company_business_status: Yup.string().required("Company Business Status is required!"),
    director_bvn: Yup.string().required("Director BVN is required!"),
    document_beneficiary_type: Yup.string().required("Document Beneficiary Type is required!"),
    director_tin: Yup.string().required("Director TIN is required!"),
    document_type: Yup.string().required("Document Type is required!"),
    cac_documents: Yup.string().required("CAC Documents are required!"),
    cac_7_documents: Yup.string().required("CAC 7 Documents are required!"),
    cac_2_documents: Yup.string().required("CAC 2 Documents are required!"),
    document_beneficiary_file: Yup.string().required("Document Beneficiary File is required!"),
    document_file: Yup.string().required("Document File is required!"),
  });


  const validationSchema = Yup.lazy(values => {
    return values.business_type === 'starter' ? starterSchema : registeredSchema;
  });


  const formik = useFormik({
    initialValues: {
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
    },
    validationSchema,
    validateOnMount: true,
    onSubmit: async (values) => {
      handleSubmit(values);
    },
  });

  const onFileUpload = (file: string, name: string) => {
    formik.setFieldValue(name, file);
  };

  const handleSubmit = async (values: any) => {
    setIsLoading(true);
    let payload;
    if (values.business_type === "starter") {
      payload = {
        business_type: values.business_type,
        id_number: values.id_number,
        id_type: values.id_type,
        dob: values.dob,
        id_file: values.id_file,
        proof_of_address: values.proof_of_address,
        note: values.note,
        bvn: values.bvn,
        nin: values.nin,
      };
    } else {
      payload = {
        business_type: values.business_type,
        business_description: values.business_description,
        director_nin: values.director_nin,
        company_business_status: values.company_business_status,
        director_bvn: values.director_bvn,
        document_beneficiary_type: values.document_beneficiary_type,
        director_tin: values.director_tin,
        document_type: values.document_type,
        cac_documents: values.cac_documents,
        cac_7_documents: values.cac_7_documents,
        cac_2_documents: values.cac_2_documents,
        document_beneficiary_file: values.document_beneficiary_file,
        document_file: values.document_file,
        proof_of_address: values.proof_of_address,
        note: values.note,
      };
    }
    try {
      const response = await createKyc(payload);
      notifySuccess(response.message);
      setIsLoading(false);
      router.push({
        pathname: "/your-business/kyc-verification"
      });
    } catch (error) {
      notifyError((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout pageTitle="KYC Verification" icon="kyc">
      <WebPageTitle title="Submit KYC Document | Sarepay Merchant Portal" />
      <div className="pt-5">
        <Image
          src="/images/arrow-back.svg"
          alt="Back Arrow"
          className="cursor-pointer"
          onClick={() => router.back()}
          width={36}
          height={36}
          priority
        />
        <div className="flex justify-center">
          <Card extraPadding>
            <form onSubmit={formik.handleSubmit} className="mt-10">
              <div>
                <label className="font-semibold">Select Business Type</label>
                <select
                  className="h-[60px] px-2 w-full rounded-lg border-[1px] border-[#CAC4D0] focus:border-[#6750A4] focus:outline-none text-sm mb-5"
                  onChange={formik.handleChange}
                  name="business_type"
                  value={formik.values.business_type}
                >
                  <option value="">--Select--</option>
                  <option value="starter">Starter</option>
                  <option value="registered">Registered</option>
                </select>
              </div>
              {
                formik.values.business_type === "starter" ?
                  <div>
                    <div className="flex">
                      <FloatingLabelInput
                        label="ID Number"
                        id="id_number"
                        type="text"
                        htmlFor="id_number"
                        formik={formik}
                        {...formik.getFieldProps("id_number")}
                        numberOnly
                      />
                      <select
                        className="h-[60px] px-2 w-full rounded-lg border-[1px] border-[#CAC4D0] focus:border-[#6750A4] focus:outline-none text-sm mb-5"
                        onChange={formik.handleChange}
                        name="id_type"
                        value={formik.values.id_type}>
                        <option value="">--ID Type--</option>
                        <option value="starter">Driver License</option>
                        <option value="registered">Government ID</option>
                      </select>
                    </div>
                    <div className="flex">
                      <FloatingLabelInput
                        label="ID File"
                        id="id_file"
                        type="text"
                        htmlFor="id_file"
                        formik={formik}
                        {...formik.getFieldProps("id_file")}
                      />
                      <FloatingLabelInput
                        label="DOB"
                        id="dob"
                        type="date"
                        htmlFor="dob"
                        formik={formik}
                        {...formik.getFieldProps("dob")}
                      />
                    </div>
                    <div className="flex">
                      <FloatingLabelInput
                        label="BVN"
                        id="bvn"
                        type="text"
                        htmlFor="bvn"
                        formik={formik}
                        {...formik.getFieldProps("bvn")}
                        numberOnly
                      />
                      <FloatingLabelInput
                        label="NIN"
                        id="nin"
                        type="text"
                        htmlFor="nin"
                        formik={formik}
                        {...formik.getFieldProps("nin")}
                        numberOnly
                      />
                    </div>
                    <UploadComponent
                      onFileUpload={onFileUpload}
                      buttonText="Select File"
                      supportedFormats={["JPEG", "PNG", "GIF"]}
                      name="proof_of_address"
                      text="Proof of Address (e.g Utility Bill)"
                    />
                    <FloatingLabelInput
                      label="Note"
                      id="note"
                      type="text"
                      htmlFor="note"
                      formik={formik}
                      {...formik.getFieldProps("note")}
                    />

                  </div> : null
              }
              {
                formik.values.business_type === "registered" ?
                  <div>
                    <div className="flex">
                      <FloatingLabelInput
                        label="Business Description"
                        id="business_description"
                        type="text"
                        htmlFor="business_description"
                        formik={formik}
                        {...formik.getFieldProps("business_description")}
                      />
                      <FloatingLabelInput
                        label="Director BVN"
                        id="director_bvn"
                        type="text"
                        htmlFor="director_bvn"
                        formik={formik}
                        {...formik.getFieldProps("director_bvn")}
                        numberOnly
                      />
                    </div>
                    <div className="flex">
                      <FloatingLabelInput
                        label="Director Nin"
                        id="director_nin"
                        type="text"
                        htmlFor="director_nin"
                        formik={formik}
                        {...formik.getFieldProps("director_nin")}
                        numberOnly
                      />
                      <FloatingLabelInput
                        label="Business Status"
                        id="company_business_status"
                        type="text"
                        htmlFor="company_business_status"
                        formik={formik}
                        {...formik.getFieldProps("company_business_status")}
                      /></div>
                    <div className="flex">
                      <FloatingLabelInput
                        label="Document Type"
                        id="document_type"
                        type="text"
                        htmlFor="document_type"
                        formik={formik}
                        {...formik.getFieldProps("document_type")}
                      />
                      <FloatingLabelInput
                        label="Director Tin"
                        id="director_tin"
                        type="text"
                        htmlFor="director_tin"
                        formik={formik}
                        {...formik.getFieldProps("director_tin")}
                        numberOnly
                      />
                    </div>
                    <FloatingLabelInput
                      label="Document Beneficiary Type"
                      id="document_beneficiary_type"
                      type="text"
                      htmlFor="document_beneficiary_type"
                      formik={formik}
                      {...formik.getFieldProps("document_beneficiary_type")}
                    />
                    <FloatingLabelInput
                      label="Note"
                      id="note"
                      type="text"
                      htmlFor="note"
                      formik={formik}
                      {...formik.getFieldProps("note")}
                    />
                    <UploadComponent
                      onFileUpload={onFileUpload}
                      buttonText="Select File"
                      supportedFormats={["JPEG", "PNG", "GIF"]}
                      name="cac_7_documents"
                      text="CAC 7 Documents"
                    />
                    <UploadComponent
                      onFileUpload={onFileUpload}
                      buttonText="Select File"
                      supportedFormats={["JPEG", "PNG", "GIF"]}
                      name="cac_2_documents"
                      text="CAC 2 Ddocuments"
                    />
                    <UploadComponent
                      onFileUpload={onFileUpload}
                      buttonText="Select File"
                      supportedFormats={["JPEG", "PNG", "GIF"]}
                      name="proof_of_address"
                      text="Proof Of Address"
                    />
                    <UploadComponent
                      onFileUpload={onFileUpload}
                      buttonText="Select File"
                      supportedFormats={["JPEG", "PNG", "GIF"]}
                      name="document_file"
                      text="Document File"
                    />
                    <UploadComponent
                      onFileUpload={onFileUpload}
                      buttonText="Select File"
                      supportedFormats={["JPEG", "PNG", "GIF"]}
                      name="document_beneficiary_file"
                      text="Document Beneficiary File"
                    />
                    <UploadComponent
                      onFileUpload={onFileUpload}
                      buttonText="Select File"
                      supportedFormats={["JPEG", "PNG", "GIF"]}
                      name="cac_documents"
                      text="CAC Documents"
                    />
                  </div> : null
              }
              <div className="flex justify-center mt-12">
                <Button
                  text={isLoading ? <Loader /> : "Submit"}
                  ariaLabel="Submit Button"
                  disabled={!formik.isValid || isLoading}
                  primary
                />
              </div>
            </form>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default KYCPage;
