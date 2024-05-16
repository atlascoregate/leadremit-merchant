import React, { useState, ChangeEvent, Fragment, useEffect } from "react";
import Button from "@/components/button";
import Modal from "@/components/modal";
import FloatingLabelInput from "@/components/floating-input";
import { createVirtualAccount } from "@/services/collections";
import { getSubaccounts } from "@/services/transaction";
import Notify from "@/util/notify";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";

interface AddAccountProps {
  isModalOpen: boolean;
  closeModal: () => void;
  fetchVirtualAccounts: () => void;
}

interface StateProps {
  banks: [];
  accountType: string;
  virtualType: string;
  businessType: string;
  subAccounts: any[];
  selectedSubAccount: string;
}

interface VirtualAccountPayload {
  type: string;
  first_name: string;
  last_name: string;
  other_name?: string;
  phone_number: string;
  bvn: string;
  dob: string;
  business_type: string;
  virtual_account_type: string;
  amount?: string;
  rc_number?: string;
  business_name?: string;
  subaccount_id?: string;
}

const RequestVirtualAccount: React.FC<AddAccountProps> = ({
  isModalOpen,
  closeModal,
  fetchVirtualAccounts,
}) => {
  const [state, setState] = useState<StateProps>({
    banks: [],
    accountType: "",
    virtualType: "",
    businessType: "",
    subAccounts: [],
    selectedSubAccount: "",
  });

  const notRequiredValidation = (accountType: string, errorMessage: string) => {
    if (state.accountType === accountType) {
      return Yup.string().notRequired();
    } else {
      return Yup.string().required(errorMessage);
    }
  };

  const requiredValidation = (accountType: string, errorMessage: string) => {
    if (state.accountType === accountType) {
      return Yup.string().required(errorMessage);
    } else {
      return Yup.string().notRequired();
    }
  };

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      otherName: "",
      phoneNumber: "",
      businessName: "",
      rcNumber: "",
      bvn: "",
      dob: "",
      amount: "",
    },
    validationSchema: Yup.object().shape({
      firstName: Yup.string().required("First name is required!"),
      lastName: Yup.string().required("Last name is required!"),
      otherName: requiredValidation("Personal", "Other name is required!"),
      phoneNumber: Yup.string()
        .required("Phone number is required!")
        .min(11, "Phone should contain 11 digits"),
      businessName: notRequiredValidation(
        "Personal",
        "Business name is required!"
      ),
      rcNumber: notRequiredValidation("Personal", "RC Number is required!"),
      bvn: Yup.string()
        .required("Bvn is required!")
        .min(11, "BVN should contain 11 digits"),
      dob: Yup.string().required("Date of birth is required!"),
      amount:
        state.virtualType === "Onetime"
          ? Yup.string().required("Amount is required!")
          : Yup.string().notRequired(),
    }),

    validateOnMount: true,

    onSubmit: async () => {
      requestVirtualAccount();
    },
  });

  useEffect(() => {
    if (state.businessType === "subaccount") {
      fetchSubAccounts();
    }
  }, [state.businessType]);

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target;
    setState({ ...state, [e.target.name]: value });
  };

  const fetchSubAccounts = async () => {
    const subAccounts = await getSubaccounts();
    setState({ ...state, subAccounts });
  };

  function addToPayload(
    payload: VirtualAccountPayload,
    optionalProps: [keyof VirtualAccountPayload, string | undefined][]
  ): void {
    optionalProps.forEach(([property, value]) => {
      if (value) {
        payload[property] = value;
      }
    });
  }

  const requestVirtualAccount = async () => {
    const {
      firstName,
      lastName,
      otherName,
      phoneNumber,
      bvn,
      dob,
      amount,
      businessName,
      rcNumber,
    } = formik.values;
    const payload = {
      type: state.accountType,
      first_name: firstName,
      last_name: lastName,
      phone_number: phoneNumber,
      bvn,
      dob,
      business_type: state.businessType,
      virtual_account_type: state.virtualType,
    };

    const optionalProps: [keyof VirtualAccountPayload, string | undefined][] = [
      ["amount", amount],
      ["rc_number", rcNumber],
      ["other_name", otherName],
      ["business_name", businessName],
      ["subaccount_id", state.selectedSubAccount],
    ];

    addToPayload(payload, optionalProps);

    try {
      const response = await createVirtualAccount(payload);
      // @ts-ignore
      Notify.success(response.message);
      closeModal();
      setState({ ...state, accountType: "" });
      await fetchVirtualAccounts();
    } catch (error: any) {
      // toast.error(error.message, {
      //   style: {
      //     color: "#fff",
      //     background: "#EB5757",
      //   },
      // });
      Notify.error(error.message);
    }
  };

  return (
    <Modal isOpen={isModalOpen} onClose={closeModal}>
      <div className="mt-5">
        <form onSubmit={formik.handleSubmit}>
          <label className="text-sm">Select Type</label>
          <select
            className="h-[60px] px-2 w-full rounded-lg border-[1px] border-[#CAC4D0] focus:border-[#6750A4] focus:outline-none text-sm mb-5"
            onChange={handleChange}
            name="accountType"
            value={state.accountType}
          >
            <option value="Select Type">--Select--</option>
            <option value="Personal">Personal</option>
            <option value="Corporate">Corporate</option>
          </select>

          {state.accountType && state.accountType !== "Select Type" ? (
            <Fragment>
              <div className="grid grid-cols-2 gap-4">
                <FloatingLabelInput
                  label="First name"
                  id="firstName"
                  type="text"
                  htmlFor="firstName"
                  formik={formik}
                  maxLength={10}
                  {...formik.getFieldProps("firstName")}
                />

                <FloatingLabelInput
                  label="Last name"
                  id="lastName"
                  type="text"
                  htmlFor="lastName"
                  formik={formik}
                  {...formik.getFieldProps("lastName")}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {state.accountType === "Personal" ? (
                  <FloatingLabelInput
                    label="Other name"
                    id="otherName"
                    type="text"
                    htmlFor="otherName"
                    formik={formik}
                    {...formik.getFieldProps("otherName")}
                  />
                ) : (
                  <FloatingLabelInput
                    label="Business name"
                    id="businessName"
                    type="text"
                    htmlFor="businessName"
                    formik={formik}
                    {...formik.getFieldProps("businessName")}
                  />
                )}

                <FloatingLabelInput
                  label="Date of birth"
                  id="dob"
                  type="date"
                  htmlFor="dob"
                  formik={formik}
                  {...formik.getFieldProps("dob")}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <FloatingLabelInput
                  label="Phone number"
                  id="phoneNumber"
                  type="text"
                  htmlFor="phoneNumber"
                  formik={formik}
                  maxLength={11}
                  {...formik.getFieldProps("phoneNumber")}
                />

                <FloatingLabelInput
                  label="BVN"
                  id="bvn"
                  type="text"
                  htmlFor="bvn"
                  formik={formik}
                  maxLength={11}
                  {...formik.getFieldProps("bvn")}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <select
                  className="h-[60px] px-2 w-full rounded-lg border-[1px] border-[#CAC4D0] focus:border-[#6750A4] focus:outline-none text-sm mb-5"
                  onChange={handleChange}
                  name="virtualType"
                  value={state.virtualType}
                >
                  <option value="Virtual account type">
                    --Virtual account type--
                  </option>

                  <option value="Onetime">Onetime</option>
                  <option value="Permanent">Permanent</option>
                </select>

                {state.virtualType === "Onetime" && (
                  <FloatingLabelInput
                    label="Amount"
                    id="amount"
                    type="text"
                    htmlFor="amount"
                    formik={formik}
                    {...formik.getFieldProps("amount")}
                  />
                )}

                <select
                  className="h-[60px] px-2 w-full rounded-lg border-[1px] border-[#CAC4D0] focus:border-[#6750A4] focus:outline-none text-sm mb-5"
                  onChange={handleChange}
                  name="businessType"
                  value={state.businessType}
                >
                  <option value="Virtual account type">
                    --Business type--
                  </option>

                  <option value="main">Main</option>
                  <option value="subaccount">Sub-account</option>
                </select>
              </div>

              <div className="grid gris-cols-2 gap-4">
                {state.businessType === "subaccount" && (
                  <select
                    className="h-[60px] px-2 w-full rounded-lg border-[1px] border-[#CAC4D0] focus:border-[#6750A4] focus:outline-none text-sm mb-5"
                    onChange={handleChange}
                    name="selectedSubAccount"
                    value={state.selectedSubAccount}
                  >
                    <option value="Virtual account type">
                      --Select sub-account--
                    </option>

                    {state.subAccounts.map((option: any) => (
                      <option key={option.id} value={option.id}>
                        {option.merchant_name}
                      </option>
                    ))}
                  </select>
                )}
                {state.accountType === "Corporate" && (
                  <FloatingLabelInput
                    label="RC Number"
                    id="rcNumber"
                    type="text"
                    htmlFor="rcNumber"
                    formik={formik}
                    {...formik.getFieldProps("rcNumber")}
                  />
                )}
              </div>
            </Fragment>
          ) : (
            ""
          )}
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

export default RequestVirtualAccount;
