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
import Loader from "@/components/loader";

interface StateProps {
    merchant_name: string,
    mode: boolean,
    contactEmail: string,
    amount: string;
    banks: [];
    selectedOption: string;
    accountName: string;
    percentage: string;
    note: string;
    accountNumber: string;
}

const SubAccountForm: React.FC = ({ }) => {
    const router = useRouter();
    const { postSubAccountAmount } = useSubAccount();
    const [isLoading, setIsLoading] = useState(false);

    const formik = useFormik({
        initialValues: {
            accountNumber: "",
            accountName: "",
            amount: "",
            merchant_name: "",
            mode: false,
            contactEmail: "",
            percentage: "",
            note: "",
        },
        validationSchema: Yup.object().shape({
            accountNumber: Yup.string().required("Account number is required!").min(10, "Account number must be 10 digits"),
            accountName: Yup.string().required("Account name is required!"),
            amount: Yup.string().required("Amount is required!"),
            merchant_name: Yup.string().required("Merchant name is required!"),
            mode: Yup.boolean().required("Mode is required!"),
            contactEmail: Yup.string().email("Invalid email format").required("Contact email is required!"),
            percentage: Yup.string().required("Percentage is required!"),
            note: Yup.string().required("Note is required!"),
        }),
        validateOnMount: true,
        onSubmit: async () => {
            postDisbursement();
        },
    });

    const [state, setState] = useState<StateProps>({
        banks: [],
        selectedOption: "",
        accountNumber: "",
        accountName: "",
        amount: "",
        merchant_name: "",
        mode: false,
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
        setIsLoading(true);
        const payload = {
            amount: formik.values.amount,
            bank_code: state.selectedOption,
            account_number: formik.values.accountNumber,
            account_name: formik.values.accountName,
            merchant_name: formik.values.merchant_name,
            mode: formik.values.mode,
            percentage: formik.values.percentage,
        };
        try {
            const response = await postSubAccountAmount(payload);
            notifySuccess(response.message);
            setIsLoading(false);
            router.push({
                pathname: "/dashboard/your-business/sub-accounts",
            });
        } catch (error) {
            notifyError((error as Error).message);
            setIsLoading(false);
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
                    <div className="grid grid-cols-2 gap-5">
                        <FloatingLabelInput
                            label="Merchant Name"
                            id="merchant_name"
                            type="text"
                            htmlFor="merchant_name"
                            formik={formik}
                            maxLength={10}
                            {...formik.getFieldProps("merchant_name")}
                        />

                        <FloatingLabelInput
                            label="Sub Account Mode"
                            id="mode"
                            type="text"
                            htmlFor="mode"
                            formik={formik}
                            maxLength={10}
                            {...formik.getFieldProps("mode")}
                            onChange={(e) => {
                                const value = e.target.value.toLowerCase() === 'true';
                                formik.setFieldValue('mode', value);
                            }}
                        />
                    </div>

                    <FloatingLabelInput
                        label="Contact Email"
                        id="contactEmail"
                        type="text"
                        htmlFor="contactEmail"
                        formik={formik}
                        {...formik.getFieldProps("contactEmail")}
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
                    <p>If provided, this email address will get transaction notification</p>
                    <div className="grid grid-cols-2 gap-5 mt-5">
                        <div>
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
                        </div>
                        <div className="mt-6">
                            <FloatingLabelInput
                                label="Amount"
                                id="amount"
                                type="text"
                                htmlFor="amount"
                                formik={formik}
                                maxLength={10}
                                {...formik.getFieldProps("amount")}
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-5">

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
                    </div>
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
                        text={isLoading ? <Loader /> : "Submit"}
                        ariaLabel="Sign In Button"
                        disabled={isLoading}
                        primary
                    />
                </form>
            </div>
        </Layout>
    );
};

export default SubAccountForm;
