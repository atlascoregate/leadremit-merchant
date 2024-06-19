import { create } from "zustand";
import {
    postDisbursementAmount,
    verifyDisbursementOtp,
    viewDisbursement,
    getDisbursementHistory
} from "@/services/disbursement";

const initialState = {
    postDisbursementAmountLoading: false,
    verifyDisbursementOtp: false,
    viewDisbursementLoading: false,
};

const useDisbursement = create(
    (set, get) => ({
        ...initialState,
        postDisbursementAmount: async (payload) => {
            set((state) => ({
                ...state,
            }));
            const { data, message } = await  postDisbursementAmount(payload);
            set((state) => ({
                ...state,
                disburse:data,
                disburse_payload:payload
            }));
            return {
                message,
                disburse:data,
                disburse_payload:payload,
            };
        },
        verifyDisbursementOtp: async (payload) => {
            set((state) => ({
                ...state,
                verifyDisbursementOtpLoading: true,
            }));
            const { data, message } = await verifyDisbursementOtp(payload);
            set((state) => ({
                ...state,
                message,
            }));
            return {
                message
            };
        },
        viewDisbursement: async (payload) => {
            set((state) => ({
                ...state,
                viewDisbursementLoading: true,
            }));
            const { data, message } = await viewDisbursement(payload);
            set((state) => ({
                ...state,
                disbursements_details: data.disbursement,
            }));
            return {
                disbursements_details: data.disbursement,
            };
        },
        searchDisbursementHistory: async (searchParams) => {
            set((state) => ({
                ...state,
                getDisbursementHistoryLoading: true
            }));
            try {
                const disbursements = await getDisbursementHistory(searchParams);
                set((state) => ({
                    ...state,
                    disbursements,
                }));
                return { disbursements };
            } finally {
                set((state) => ({
                    ...state,
                    getDisbursementHistoryLoading: false,
                }));
            }
        },
    }),
);


export default useDisbursement;