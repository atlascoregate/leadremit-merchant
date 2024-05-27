import { create } from "zustand";
import {
    getSubAccountHistory,
    postSubAccountAmount,
} from "@/services/sub-account";

const initialState = {
    getSubAccountHistoryLoading: false,
    postSubAccountAmountLoading: false,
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
                getSubAccountHistory: value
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

                }));
                return {};
            } finally {
                set((state) => ({
                    ...state,
                    postSubAccountAmountLoading: false
                }));
            }
        },
    }),
);


export default useSubAccount;