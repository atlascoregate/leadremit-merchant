import React, { useState } from "react";
import Layout from "@/components/layout/dashboard-layout";
import DashboardNavbar from "@/components/dashboard/navbar";
import Image from "next/image";
import FloatingLabelInput from "@/components/floating-input";
import Button from "@/components/button";
import Link from "next/link";

interface SubAccountsFormProps {
    title: string;
}

const SubAccountsForm: React.FC<SubAccountsFormProps> = ({ title }) => {
    const [value, setValue] = useState("");
    const handleFileChange = (file: File) => {
        console.log("Selected file:", file);
    };
    return (
        <Layout pageTitle={title}>
            <div>
                <DashboardNavbar />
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

                    <div className="bg-white p-2 md:m-20  md:p-10 mt-10 rounded">
                        <div className="flex w-full">
                            <div className="w-1/2">
                                <FloatingLabelInput
                                    name="Merchant Name"
                                    id="merchantName"
                                    type="text"
                                    htmlFor="merchantName"
                                    value={value}
                                    onChange={({ target }) => setValue(target.value)}
                                />
                            </div>
                            <div className="w-1/2">
                                <FloatingLabelInput
                                    name="Sub Account Mode"
                                    id="subAccountMode"
                                    type="text"
                                    htmlFor="subAccountMode"
                                    value={value}
                                    onChange={({ target }) => setValue(target.value)}
                                />
                            </div>
                        </div>
                        <FloatingLabelInput
                            name="Contact Email"
                            id="contactEmail"
                            type="text"
                            htmlFor="contactEmail"
                            value={value}
                            onChange={({ target }) => setValue(target.value)}
                        />
                        <div>
                            <p className="openSansRegular text-[#8C8C8C] text-sm">If provided, this email address will get transaction notification</p>
                            <div className="flex w-full mt-5">
                                <div className="w-1/2">
                                    <FloatingLabelInput
                                        name="Account Number"
                                        id="accountNumber"
                                        type="text"
                                        htmlFor="accountNumber"
                                        value={value}
                                        onChange={({ target }) => setValue(target.value)}
                                    />
                                </div>
                                <div className="w-1/2">
                                    <FloatingLabelInput
                                        name="Bank"
                                        id="bank"
                                        type="text"
                                        htmlFor="bank"
                                        value={value}
                                        onChange={({ target }) => setValue(target.value)}
                                    />
                                </div>
                            </div>

                            <div className="flex w-full mt-5">
                                <div className="w-1/2">
                                    <FloatingLabelInput
                                        name="Sub Account Name"
                                        id="subAccountName"
                                        type="text"
                                        htmlFor="subAccountName"
                                        value={value}
                                        onChange={({ target }) => setValue(target.value)}
                                    />
                                </div>
                                <div className="w-1/2">
                                    <FloatingLabelInput
                                        name="Percentage"
                                        id="description"
                                        type="text"
                                        htmlFor="description"
                                        value={value}
                                        onChange={({ target }) => setValue(target.value)}
                                    />
                                </div>
                            </div>

                            <FloatingLabelInput
                                name="Message"
                                id="message"
                                type="text"
                                htmlFor="message"
                                value={value}
                                onChange={({ target }) => setValue(target.value)}
                            />
                        </div>
                        <Link href="/dashboard/my-business/sub-accounts/table">
                            <div className="flex justify-center w-full">
                                <Button
                                    className="w-4/5 text-center text-white mt-5 p-3 rounded sarepayBlue"
                                    text="Create Merchant"
                                    ariaLabel="Create Merchant Button"
                                />
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default SubAccountsForm;
