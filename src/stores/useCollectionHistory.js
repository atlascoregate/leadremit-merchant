import { create } from "zustand";
import {
    getCollectionHistory,
    getVirtualAccounts
} from "@/services/collections";
import moment from "moment";

const initialState = {
    getCollectionHistoryLoading: false,
    getVirtualAccountsHistoryLoading: false,
    virtual_accounts:[],
    collections: [],
    pagination: {
        "count": 0,
        "total": 0,
        "per_page": 0,
        "current_page": 1,
        "last_page": 1,
    },
    showFilter: false
};

const useCollectionHistory = create(
    (set, get) => ({
        ...initialState,
        fetchCollectionHistory: async (searchParams) => {
            set((state) => ({
                ...state,
                getCollectionHistoryLoading: true
            }));
            try {
                let params = searchParams;
                const { collections, pagination } = await getCollectionHistory(params) || {};
                set((state) => ({
                    ...state,
                    collections,
                    pagination,
                }));
                return { collections };
            } finally {
                set((state) => ({
                    ...state,
                    getCollectionHistoryLoading: false,
                }));
            }
        },
        fetchVirtualAccounts: async (searchParams) => {
            set((state) => ({
                ...state,
                getVirtualAccountsHistoryLoading: true
            }));
            try {
                let params = searchParams;
                const { virtual_accounts, pagination } = await getVirtualAccounts(params) || {};
                set((state) => ({
                    ...state,
                    virtual_accounts,
                    pagination,
                }));
                return { virtual_accounts };
            } finally {
                set((state) => ({
                    ...state,
                    getVirtualAccountsHistoryLoading: false,
                }));
            }
        },
    }),
);


export default useCollectionHistory;