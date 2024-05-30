import React, { useState, useEffect, ChangeEvent } from "react";
import Button from "@/components/button";
import Modal from "@/components/modal";
import FloatingLabelInput from "@/components/floating-input";
import { getBanks, performNameCheck } from "@/services/bank";
import { addSettlementAccount } from "@/services/transaction";
// import Notify from "@/util/notify";
import { useFormik } from "formik";
import * as Yup from "yup";
import { notifyError, notifySuccess } from "@/util/utils";

interface AddAccountProps {
  isModalOpen: boolean;
  closeModal: () => void;
}

interface StateProps {
  banks: [];
  selectedOption: string;
  accountName: string;
}

const AddSettlementAccount: React.FC<AddAccountProps> = ({
  isModalOpen,
  closeModal,
}) => {
  const formik = useFormik({
    initialValues: {
      accountNumber: "",
      accountName: "",
    },
    validationSchema: Yup.object().shape({
      accountNumber: Yup.string()
        .required("Account number is required!")
        .min(10, "Account number must be 10 digits"),
      accountName: Yup.string().required("Account name is required!"),
    }),

    validateOnMount: true,

    onSubmit: async () => {
      createSettlementAccount();
    },
  });

  const [state, setState] = useState<StateProps>({
    banks: [],
    selectedOption: "",
    accountName: "",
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

  const createSettlementAccount = async () => {
    const payload = {
      bank_code: state.selectedOption,
      account_number: formik.values.accountNumber,
      account_name: formik.values.accountName,
    };
    try {
      const response = await addSettlementAccount(payload);
      // @ts-ignore
      notifySuccess(response.message);
      closeModal();
    } catch (error: any) {
      closeModal();
      notifyError(error.message);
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
      notifyError(error.message);
    }
  };

  return (
    <Modal isOpen={isModalOpen} onClose={closeModal}>
      <div className="mt-5">
        <form onSubmit={formik.handleSubmit}>
          <label className="text-sm">Select bank</label>
          <select
            className="h-[60px] px-2 w-full rounded-lg border-[1px] border-[#CAC4D0] focus:border-[#6750A4] focus:outline-none text-sm mb-5"
            onChange={handleChange}
          >
            <option value="Select Type">--Select bank--</option>

            {state.banks.map((bank: any, index) => (
              <option key={index} value={bank.code}>
                {bank.name}
              </option>
            ))}
          </select>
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
    </Modal>
  );
};

export default AddSettlementAccount;
