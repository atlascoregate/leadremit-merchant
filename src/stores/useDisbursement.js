import { create } from "zustand";
import {
    getDisbursementHistory,
    postDisbursementAmount,
    verifyDisbursementOtp,
    viewDisbursement
} from "@/services/disbursement";

const initialState = {
    getDisbursementHistoryLoading: false,
    postDisbursementAmountLoading: false,
    verifyDisbursementOtp: false,
    viewDisbursementLoading: false,
};

const useDisbursement = create(
    (set, get) => ({
        ...initialState,
        getDisbursementHistory: async (filter) => {
            set((state) => ({
                ...state,
                getDisbursementHistoryLoading: true
            }));
            try {
                const { data, message } = await getDisbursementHistory(filter);
                set((state) => ({
                    ...state,
                    disbursements: data.disbursements,
                }));
                return { disbursements: data.disbursements };
            } finally {
                set((state) => ({
                    ...state,
                    getDisbursementHistoryLoading: false
                }));
            }
        },
        setDisbursementHistoryLoading: async (value) => {
            set((state) => ({
                ...state,
                getDisbursementHistoryLoading: value
            }));
           
        },
        postDisbursementAmount: async (payload) => {
            set((state) => ({
                ...state,
                postDisbursementLoading: true
            }));
            try {
                const { data, message } = await postDisbursementAmount(payload);
                set((state) => ({
                    ...state,

                }));
                return {};
            } finally {
                set((state) => ({
                    ...state,
                    getDisbursementHistoryLoading: false
                }));
            }
        },
        verifyDisbursementOtp: async (payload) => {
            set((state) => ({
                ...state,
                verifyDisbursementOtpLoading: true,
            }));
            const { data, message } = await verifyDisbursementOtp(payload);
            set((state) => ({
                ...state,

            }));
            return {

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
    }),
);


export default useDisbursement;