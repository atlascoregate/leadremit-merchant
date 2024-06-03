import { create } from "zustand";
import {
    postDisbursementAmount,
    verifyDisbursementOtp,
    viewDisbursement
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
                    postDisbursementLoading: false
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