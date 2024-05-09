import React, { useEffect } from "react";
import Layout from "@/components/layout/dashboard-layout";
import Notify from "@/util/notify";
import useDisbursement from "@/stores/useDisbursement";
import { useRouter } from "next/router";
import Image from "next/image";


const DisbursementDetails = () => {
    const { viewDisbursement, disbursements_details } = useDisbursement();
    const router = useRouter();
    const { id } = router.query;

    const getDisbursementDetails = async () => {
        try {
            const response = await viewDisbursement(id);
            Notify.success(response.message)
        } catch (error) {
            Notify.error((error as Error).message)
        }
    };

    useEffect(() => {
        getDisbursementDetails();
    }, []);
    return (
        <Layout pageTitle="Disbursement Details" icon="/images/dashboard/logout.svg">
            <div>
                <div>
                    <Image
                        src="/images/arrow-back.svg"
                        className="cursor-pointer pb-10"
                        width={36}
                        height={36}
                        onClick={() => router.back()}
                        alt="back icon"
                    />
                </div>

                <div className="lg:m-24 bg-white rounded lg:py-24 mt-28 m-2 p-6">
                    <h6>Transaction Information</h6>
                    <div className="flex justify-evenly flex-wrap w-full">
                        <div>
                            <p>Transaction Date</p>
                            <h6>{disbursements_details?.value_date}</h6>
                        </div>
                        <div>
                            <p>Transaction Date</p>
                            <h6>{disbursements_details?.recipient.recipient_account_number}</h6>
                        </div>
                        <div>
                            <p>Transaction Date</p>
                            <h6>{disbursements_details?.recipient.recipient_bank_code}</h6>
                        </div>
                        <div>
                            <p>Transaction Date</p>
                            <h6>{disbursements_details?.recipient.recipient_name}</h6>
                        </div>
                        <div>
                            <p>Transaction Date</p>
                            <h6>{disbursements_details?.amount}</h6>
                        </div>

                        <div>
                            <p>Transaction Date</p>
                            <h6>{disbursements_details?.balance_before}</h6>
                        </div>
                        <div>
                            <p>Transaction Date</p>
                            <h6>{disbursements_details?.current_balance}</h6>
                        </div>
                        <div>
                            <p>Transaction Date</p>
                            <h6>{disbursements_details?.status}</h6>
                        </div>

                        <div>
                            <p>Transaction Date</p>
                            <h6>{disbursements_details?.reference}</h6>
                        </div>
                        <div>
                            <p>Transaction Date</p>
                            <h6></h6>
                        </div>
                        <div>
                            <p>Transaction Date</p>
                            <h6></h6>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default DisbursementDetails;
