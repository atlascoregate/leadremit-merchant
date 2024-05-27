import React, { useState, useEffect, ChangeEvent } from "react";
import Button from "@/components/button";
import Layout from "@/components/layout/dashboard-layout";
import FloatingLabelInput from "@/components/floating-input";
import { getBanks, performNameCheck } from "@/services/bank";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/router";
import { notifyError, notifySuccess } from "@/util/utils";
import useSubAccount from "@/stores/useSubAccount";



interface StateProps {
    merchantName: string,
    subAccountMode: string,
    contactEmail: string,
    amount: string;
    banks: [];
    selectedOption: string;
    accountName: string;
    percentage: string;
    note: string;
    accountNumber: string;
}

const SubAccountForm: React.FC = ({

}) => {
    const router = useRouter();
    const { postSubAccount } = useSubAccount();

    const formik = useFormik({
        initialValues: {
            accountNumber: "",
            accountName: "",
            amount: "",
            merchantName: "",
            subAccountMode: "",
            contactEmail: "",
            percentage: "",
            note: "",



        },
        validationSchema: Yup.object().shape({
            accountNumber: Yup.string().required("Account number is required!").min(10, "Account number must be 10 digits"),
            accountName: Yup.string().required("Account name is required!"),
            amount: Yup.string().required("Account number is required!"),
            merchantName: Yup.string().required("Account name is required!"),
            subAccountMode: Yup.string().required("Account number is required!"),
            contactEmail: Yup.string().required("Account name is required!"),
            percentage: Yup.string().required("Account number is required!"),
            note: Yup.string().required("Account name is required!"),
        }),
        validateOnMount: true,
        onSubmit: async () => {
            postSubAccount();
        },
    });

    const [state, setState] = useState<StateProps>({
        banks: [],
        selectedOption: "",
        accountNumber: "",
        accountName: "",
        amount: "",
        merchantName: "",
        subAccountMode: "",
        contactEmail: "",
        percentage: "",
        note: "",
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
            const response = await postSubAccount(payload);
            notifySuccess(response.message);
            router.push({
                pathname: "/dashboard",
            });
        } catch (error) {
            notifyError((error as Error).message);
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
        <Layout pageTitle="Disbursement" icon="/images/dashboard/disbursement/disbursement.svg">
            <div className="lg:mx-36 lg:my-12 lg:p-10 bg-white">
                <form onSubmit={formik.handleSubmit}>
                    <FloatingLabelInput
                        label="Merchant Name"
                        id="merchantName"
                        type="text"
                        htmlFor="merchantName"
                        formik={formik}
                        maxLength={10}
                        {...formik.getFieldProps("merchantName")}
                    />
                    <FloatingLabelInput
                        label="Sub Account Mode"
                        id="subAccountMode"
                        type="text"
                        htmlFor="subAccountMode"
                        formik={formik}
                        
                        {...formik.getFieldProps("subAccountMode")}
                    />
                    <FloatingLabelInput
                        label="Contact Email"
                        id="contactEmail"
                        type="text"
                        htmlFor="contactEmail"
                        formik={formik}
                       
                        {...formik.getFieldProps("contactEmail")}
                    />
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
                    <FloatingLabelInput
                        label="Percentage"
                        id="percentage"
                        type="text"
                        htmlFor="percentage"
                        formik={formik}
                        maxLength={10}
                        {...formik.getFieldProps("percentage")}
                    />
                    <FloatingLabelInput
                        label="Note"
                        id="note"
                        type="text"
                        htmlFor="note"
                        formik={formik}
                        maxLength={10}
                        {...formik.getFieldProps("note")}
                    />
                    <Button
                        className="openSansLight text-white mt-2 text-xs p-2 rounded"
                        text="Submit"
                        ariaLabel="Submit"
                        // disabled={!formik.isValid}
                        primary
                    />
                </form>
            </div>
        </Layout>
    );
};

export default SubAccountForm;
