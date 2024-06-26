import React, { useState, ChangeEvent, Fragment, useEffect } from "react";
import Button from "@/components/button";
import Modal from "@/components/modal";
import FloatingLabelInput from "@/components/floating-input";
import { createVirtualAccount } from "@/services/collections";
import { getSubAccountHistory } from "@/services/sub-account";
import { useFormik } from "formik";
import * as Yup from "yup";
import { notifyError, notifySuccess } from "@/util/utils";
import Loader from "../loader";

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
  isLoading: boolean;
}

interface VirtualAccountPayload {
  type?: string;
  first_name?: string;
  last_name?: string;
  other_name?: string;
  phone_number: string;
  bvn: string;
  dob?: string;
  nin: string;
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
    isLoading: false,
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
      nin: "",
      amount: "",
    },
    validationSchema:
      state.virtualType !== "Onetime"
        ? Yup.object().shape({
            firstName: requiredValidation(
              "Personal",
              "First name is required!"
            ),
            lastName: requiredValidation("Personal", "Last name is required!"),
            otherName: requiredValidation(
              "Personal",
              "Other name is required!"
            ),
            phoneNumber: Yup.string()
              .required("Phone number is required!")
              .min(11, "Phone should contain 11 digits"),
            businessName: notRequiredValidation(
              "Personal",
              "Business name is required!"
            ),
            rcNumber: notRequiredValidation(
              "Personal",
              "RC Number is required!"
            ),
            bvn: Yup.string()
              .required("Bvn is required!")
              .min(11, "BVN should contain 11 digits"),
            nin: Yup.string()
              .required("Nin is required!")
              .min(11, "Nin should contain 11 digits"),
            dob:
              state.accountType === "Personal"
                ? Yup.string().required("Date of birth is required!")
                : Yup.string().notRequired(),
            amount:
              state.virtualType === "Onetime"
                ? Yup.string().required("Amount is required!")
                : Yup.string().notRequired(),
          })
        : Yup.object().shape({
            amount: Yup.string().required("Amount is required!"),
          }),

    validateOnMount: true,

    onSubmit: async () => {
      requestVirtualAccount();
    },
  });

  const resetState = () => {
    setState({
      ...state,
      isLoading: false,
      virtualType: "",
      accountType: "",
      businessType: "",
    });
    formik.setValues({
      firstName: "",
      lastName: "",
      otherName: "",
      phoneNumber: "",
      businessName: "",
      rcNumber: "",
      dob: "",
      amount: "",
      bvn: "",
      nin: "",
    });
  };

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
    const response = await getSubAccountHistory();
    setState({ ...state, subAccounts: response.data.subaccounts });
  };

  const requestVirtualAccount = async () => {
    const {
      firstName,
      lastName,
      otherName,
      phoneNumber,
      bvn,
      dob,
      nin,
      amount,
      businessName,
      rcNumber,
    } = formik.values;

    const commonPayload = {
      type: state.accountType,
      virtual_account_type: state.virtualType,
      bvn,
      nin,
      phone_number: phoneNumber,
      business_type: state.businessType,
      subaccount_id: state.selectedSubAccount
        ? state.selectedSubAccount
        : undefined,
    };
    const personalAccountPayload = {
      ...commonPayload,
      first_name: firstName,
      last_name: lastName,
      other_name: otherName,
      dob,
    };

    const corporateAccountPayload = {
      ...commonPayload,
      rc_number: rcNumber,
      business_name: businessName,
    };

    try {
      setState({ ...state, isLoading: true });
      let payloadDecider = {};

      if (state.virtualType === "Onetime") {
        payloadDecider = { virtual_account_type: state.virtualType, amount };
      } else if (state.accountType === "Personal") {
        payloadDecider = personalAccountPayload;
      } else {
        payloadDecider = corporateAccountPayload;
      }

      const response = await createVirtualAccount(payloadDecider);
      // @ts-ignore
      notifySuccess(response.message);
    } catch (error: any) {
      notifyError(error.message);
    } finally {
      closeModal();
      resetState();
      await fetchVirtualAccounts();
    }
  };

  return (
    <Modal isOpen={isModalOpen} onClose={closeModal}>
      <div className="mt-5">
        <form onSubmit={formik.handleSubmit}>
          <label className="text-sm">Virtual account type</label>
          <select
            className="h-[60px] px-2 w-full rounded-md border-[1px] border-[#dcdcdc] focus:border-[#6750A4] focus:outline-none text-sm mb-5"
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

          {state.virtualType && (
            <Fragment>
              {state.virtualType === "Onetime" ? (
                <FloatingLabelInput
                  label="Amount"
                  id="amount"
                  type="text"
                  htmlFor="amount"
                  formik={formik}
                  {...formik.getFieldProps("amount")}
                />
              ) : (
                <Fragment>
                  <label className="text-sm">Select Type</label>
                  <select
                    className="h-[60px] px-2 w-full rounded-md border-[1px] border-[#dcdcdc] focus:border-[#6750A4] focus:outline-none text-sm mb-5"
                    onChange={handleChange}
                    name="accountType"
                    value={state.accountType}
                  >
                    <option value="Account Type">--Select type--</option>
                    <option value="Personal">Personal</option>
                    <option value="Corporate">Corporate</option>
                  </select>

                  {state.accountType && (
                    <Fragment>
                      {state.accountType === "Personal" ? (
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
                            <FloatingLabelInput
                              label="Other name"
                              id="otherName"
                              type="text"
                              htmlFor="otherName"
                              formik={formik}
                              {...formik.getFieldProps("otherName")}
                            />
                            <FloatingLabelInput
                              label="Phone number"
                              id="phoneNumber"
                              type="text"
                              htmlFor="phoneNumber"
                              formik={formik}
                              maxLength={11}
                              {...formik.getFieldProps("phoneNumber")}
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <FloatingLabelInput
                              label="NIN"
                              id="nin"
                              type="text"
                              htmlFor="nin"
                              formik={formik}
                              maxLength={11}
                              {...formik.getFieldProps("nin")}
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
                            <FloatingLabelInput
                              label="Date of birth"
                              id="dob"
                              type="date"
                              htmlFor="dob"
                              formik={formik}
                              {...formik.getFieldProps("dob")}
                            />
                            <select
                              className="h-[60px] px-2 w-full rounded-md border-[1px] border-[#dcdcdc] focus:border-[#6750A4] focus:outline-none text-sm mb-5"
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
                                className="h-[60px] px-2 w-full rounded-md border-[1px] border-[#CAC4D0] focus:border-[#6750A4] focus:outline-none text-sm mb-5"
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
                          </div>
                        </Fragment>
                      ) : (
                        <Fragment>
                          <div className="grid grid-cols-2 gap-4">
                            <FloatingLabelInput
                              label="Business name"
                              id="businessName"
                              type="text"
                              htmlFor="businessName"
                              formik={formik}
                              {...formik.getFieldProps("businessName")}
                            />
                            <FloatingLabelInput
                              label="RC Number"
                              id="rcNumber"
                              type="text"
                              htmlFor="rcNumber"
                              formik={formik}
                              {...formik.getFieldProps("rcNumber")}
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
                            <FloatingLabelInput
                              label="NIN"
                              id="nin"
                              type="text"
                              htmlFor="nin"
                              formik={formik}
                              maxLength={11}
                              {...formik.getFieldProps("nin")}
                            />
                            <select
                              className="h-[60px] px-2 w-full rounded-md border-[1px] border-[#dcdcdc] focus:border-[#6750A4] focus:outline-none text-sm mb-5"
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

                            {state.businessType === "subaccount" && (
                              <select
                                className="h-[60px] px-2 w-full rounded-md border-[1px] border-[#dcdcdc] focus:border-[#6750A4] focus:outline-none text-sm mb-5"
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
                          </div>
                        </Fragment>
                      )}
                    </Fragment>
                  )}
                </Fragment>
              )}
            </Fragment>
          )}

          <Button
            className="text-white mt-2 text-xs p-2 rounded"
            text={state.isLoading ? <Loader /> : "Submit"}
            ariaLabel="Submit"
            disabled={!formik.isValid || state.isLoading}
            primary
          />
        </form>
      </div>
    </Modal>
  );
};

export default RequestVirtualAccount;
