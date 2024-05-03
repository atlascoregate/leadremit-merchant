import { create } from "zustand";
import {
    getDisbursementHistory,
    postDisbursement,
    verifyDisbursementOtp
} from "@/services/disbursement";

const initialState = {
    getDisbursementHistoryLoading: false,
    postDisbursementLoading: false,
    verifyDisbursementOtp: false,
};

const useDisbursement = create(
    (set, get) => ({
        ...initialState,
        getDisbursementHistory: async () => {
            set((state) => ({
                ...state,
                getDisbursementHistoryLoading: true
            }));
            try {
                const { data, message } = await getDisbursementHistory();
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
        postDisbursement: async () => {
            set((state) => ({
                ...state,
                postDisbursementLoading: true
            }));
            try {
                const { data, message } = await postDisbursement();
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



    }),


);


export default useDisbursement;