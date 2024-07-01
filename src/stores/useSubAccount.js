import { create } from "zustand";
import {
    postSubAccountAmount,
    updateSubAccountAmount,
    getSubaccountHistory,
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
        searchSubaccountHistory: async (searchParams) => {
            set((state) => ({
                ...state,
                getSubaccountHistoryLoading: true
            }));
            try {
                const subaccounts = await getSubaccountHistory(searchParams);
                set((state) => ({
                    ...state,
                    subaccounts,
                }));
                return { subaccounts };
            } finally {
                set((state) => ({
                    ...state,
                    getSubaccountHistoryLoading: false,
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