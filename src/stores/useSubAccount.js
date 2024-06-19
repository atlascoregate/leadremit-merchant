import { create } from "zustand";
import {
    getSubAccountHistory,
    postSubAccountAmount,
    updateSubAccountAmount,
} from "@/services/sub-account";

const initialState = {
    getSubAccountHistoryLoading: false,
    postSubAccountAmountLoading: false,
    updateSubAccountAmountLoading: false,
    deactivateSubAccountLoading: false,
};

const useSubAccount = create(
    (set, get) => ({
        ...initialState,
        getSubAccountHistory: async (filter) => {
            set((state) => ({
                ...state,
                getSubAccountHistoryLoading: true
            }));
            try {
                const { data, message } = await getSubAccountHistory(filter);
                set((state) => ({
                    ...state,
                    subaccounts: data.subaccounts,
                }));
                return { subaccounts: data.subaccounts };
            } finally {
                set((state) => ({
                    ...state,
                    getSubAccountHistoryLoading: false
                }));
            }
        },
        setSubAccountHistoryLoading: async (value) => {
            set((state) => ({
                ...state,
                getSubAccountHistoryLoading: value
            }));
        },
        postSubAccountAmount: async (payload) => {
            set((state) => ({
                ...state,
                postSubAccountAmountLoading: true
            }));
            try {
                const { data, message } = await postSubAccountAmount(payload);
                set((state) => ({
                    ...state,
                    message,
                }));
                return {
                    message
                };
            } finally {
                set((state) => ({
                    ...state,
                    postSubAccountAmountLoading: false
                }));
            }
        },
        updateSubAccountAmount: async (payload) => {
            set((state) => ({
                ...state,
                updateSubAccountAmountLoading: true
            }));
            try {
                const { data, message } = await updateSubAccountAmount(payload);


                set((state) => ({
                    ...state,
                    message,

                }));
                return {
                    message
                };
            } finally {
                set((state) => ({
                    ...state,
                    message,
                }));
            }
        },
    }),
);


export default useSubAccount;