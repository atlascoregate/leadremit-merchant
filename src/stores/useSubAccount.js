import { create } from "zustand";
import {
    getSubAccountHistory,
    postSubAccountAmount,
} from "@/services/sub-account";

const initialState = {
    getSubAccountHistory: false,
    postSubAccountLoading:false,
};

const useSubAccount = create(
    (set, get) => ({
        ...initialState,
        getSubAccount: async (filter) => {
            set((state) => ({
                ...state,
                getSubAccountHistory: true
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
                    getSubAccountHistory: false
                }));
            }
        },
        setSubAccountHistoryLoading: async (value) => {
            set((state) => ({
                ...state,
                getSubAccountHistory: value
            })); 
        },
        postSubAccount: async (payload) => {
            set((state) => ({
                ...state,
                postSubAccountLoading: true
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
                    postSubAccountLoading: false
                }));
            }
        },
    }),
);


export default useSubAccount;