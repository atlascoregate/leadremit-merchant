import React, { useState, useEffect, ChangeEvent } from "react";
import Button from "@/components/button";
import Layout from "@/components/layout/dashboard-layout";
import FloatingLabelInput from "@/components/floating-input";
import { getBanks, performNameCheck } from "@/services/bank";
import Notify from "@/util/notify";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/router";
import useDisbursement from "@/stores/useDisbursement";

interface DisbursementProps {
  isModalOpen: boolean;
  closeModal: () => void;
}

interface StateProps {
  amount: string;
  banks: [];
  selectedOption: string;
  accountName: string;
}

const Disbursement: React.FC<DisbursementProps> = ({
  isModalOpen,
  closeModal,
}) => {
  const router = useRouter();
  const { postDisbursementAmount } = useDisbursement();
  const formik = useFormik({
    initialValues: {
      accountNumber: "",
      accountName: "",
      amount: "",
    },
    validationSchema: Yup.object().shape({
      accountNumber: Yup.string().required("Account number is required!").min(10, "Account number must be 10 digits"),
      accountName: Yup.string().required("Account name is required!"),
    }),

    validateOnMount: true,

    onSubmit: async () => {
      postDisbursement();
    },
  });

  const [state, setState] = useState<StateProps>({
    banks: [],
    selectedOption: "",
    accountName: "",
    amount: "",
  });

  const accountNumber = formik.values.accountNumber;

  useEffect(() => {
    fetchBanks();
  }, []);

  useEffect(() => {
    if (accountNumber.length === 10) {
      nameCheck();
    }
  }, [accountNumber]);

  const fetchBanks = async () => {
    const banks = await getBanks();
    setState({ ...state, banks });
  };

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target;
    setState({ ...state, selectedOption: value });
  };

  const postDisbursement = async () => {
    const payload = {
      amount: formik.values.amount,
      bank_code: state.selectedOption,
      account_number: formik.values.accountNumber,
      account_name: formik.values.accountName,
    };
    try {
      const response = await postDisbursementAmount(payload);
      // @ts-ignore
      Notify.success(response.message);
      router.push({
        pathname: "/dashboard/disbursement/interbank-otp",
      });

    } catch (error) {
      Notify.error("Error creating settlement account");
    }
  };

  const nameCheck = async () => {
    const payload = {
      bank_code: state.selectedOption,
      account_number: accountNumber,
    };
    try {
      const accountName = await performNameCheck(payload);
      formik.setFieldValue("accountName", accountName);
    } catch (error: any) {
      Notify.error(error.message);
    }
  };

  return (
    <Layout pageTitle="Disbursement" icon="/images/dashboard/disbursement/disbursement.svg">
      <div className="lg:mx-36 lg:my-12 lg:p-10 bg-[white]">
        <form onSubmit={formik.handleSubmit}>


          <p className="ralewayRegular text-sm mb-10">Make New Interbank Disbursement</p>



          <label className="text-sm">Select bank</label>
          <select
            className="h-[60px] px-2 w-full rounded-lg border-[1px] border-[#CAC4D0] focus:border-[#6750A4] focus:outline-none text-sm mb-5"
            onChange={handleChange}
          >
            <option disabled defaultValue="Select bank">
              Select bank
            </option>
            {state.banks.map((bank: any, index) => (
              <option key={index} value={bank.code}>
                {bank.name}
              </option>
            ))}
          </select>

          <FloatingLabelInput
            label="Amount"
            id="amount"
            type="text"
            htmlFor="amount"
            formik={formik}
            maxLength={10}
            {...formik.getFieldProps("amount")}
          />
          <FloatingLabelInput
            label="Account number"
            id="accountNumber"
            type="text"
            htmlFor="accountNumber"
            formik={formik}
            maxLength={10}
            {...formik.getFieldProps("accountNumber")}
          />

          <FloatingLabelInput
            label="Account name"
            id="accountName"
            type="text"
            htmlFor="accountName"
            formik={formik}
            {...formik.getFieldProps("accountName")}
            readOnly
          />


          <Button
            className="openSansLight text-white mt-2 text-xs p-2 rounded"
            text="Submit"
            ariaLabel="Submit"
            disabled={!formik.isValid}
            primary
          />
        </form>
      </div>
    </Layout>
  );
};

export default Disbursement;
