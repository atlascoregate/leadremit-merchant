import { create } from "zustand";
import { getCollectionHistory } from "@/services/collections";
import { getDisbursementHistory } from "@/services/disbursement";

const initialState = {
    searchParams: {},
    searchCollectionHistoryLoading: false,
    searchDisbursementHistoryLoading: false,
    initiateSearch: false,
    collections: [],
    disbursements: []
};

const useSearch = create(
    (set, get) => ({
        ...initialState,
        handleParamsChange: (params) => {
            const { initiateSearch } = get();
            set((state) => ({
                ...state,
                searchParams: params,
                initiateSearch: true
            }));
            return { searchParams: params, initiateSearch: true };
        },
        searchCollectionHistory: async () => {
            set((state) => ({
                ...state,
                searchCollectionHistoryLoading: true
            }));
            try {
                const { searchParams } = get();
                const collections = await getCollectionHistory(searchParams);
                set((state) => ({
                    ...state,
                    collections,
                }));
                return { collections };
            } finally {
                set((state) => ({
                    ...state,
                    searchCollectionHistoryLoading: false,
                    initiateSearch: false
                }));
            }
        },
        searchDisbursementHistory: async () => {
            set((state) => ({
                ...state,
                searchDisbursementHistoryLoading: true
            }));
            try {
                const { searchParams } = get();
                const disbursements = await getDisbursementHistory(searchParams);
                set((state) => ({
                    ...state,
                    disbursements,
                }));
                return { disbursements };
            } finally {
                set((state) => ({
                    ...state,
                    searchDisbursementHistoryLoading: false,
                    initiateSearch: false
                }));
            }
        },
        handleSearchLoaderVisibility: (visibility) => {
            set((state) => ({
                ...state,
                searchCollectionHistoryLoading: visibility,
                searchDisbursementHistoryLoading: visibility,
            }));
        },
        handleReset: () => {
            set((state) => ({
                ...state,
                searchParams: {},
                showSearch: false,
                initiateSearch: false
            }));
        },
    })
);

export default useSearch;
