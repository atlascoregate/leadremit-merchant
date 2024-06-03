import { create } from "zustand";
import { getCollectionHistory } from "@/services/collections";
import { getDisbursementHistory } from "@/services/disbursement";
import moment from "moment";

const initialDateDate = {
    startDate: new Date(),
    endDate: new Date(),
    key: "selection",
}

const initialState = {
    selectionRange: initialDateDate,
    getCollectiontHistoryLoading: false,
    getDisbursementHistoryLoading: false,
    initiateFilter: false,
    showFilter: false
};

const formatDate = (date) => {
    return moment(date).format("YYYY-MM-DD");
}

const useFilter = create(
    (set, get) => ({
        ...initialState,
        toggleFilter: () => {
            const { showFilter } = get();
            set((state) => ({
                ...state,
                showFilter: !state.showFilter,
            }));
            return { showFilter };
        },
        handleDateChange: (ranges) => {
            const { initiateFilter } = get();
            set((state) => ({
                ...state,
                selectionRange: ranges.selection,
                initiateFilter: true
            }));
            return { selectionRange: ranges.selection, initiateFilter };
        },
        filterCollectionHistory: async () => {
            set((state) => ({
                ...state,
                getCollectiontHistoryLoading: true
            }));
            try {
                const { selectionRange } = get();
                const params = `start_date=${formatDate(selectionRange.startDate)}&end_date=${formatDate(selectionRange.endDate)}`
                const collections = await getCollectionHistory(params);
                set((state) => ({
                    ...state,
                    collections,
                }));
                return { collections };
            } finally {
                set((state) => ({
                    ...state,
                    getCollectiontHistoryLoading: false,
                    initiateFilter: false
                }));
            }
        },
        filterDisbursementHistory: async () => {
            set((state) => ({
                ...state,
                getDisbursementHistoryLoading: true
            }));
            try {
                const { selectionRange } = get();
                const params = `start_date=${formatDate(selectionRange.startDate)}&end_date=${formatDate(selectionRange.endDate)}`
                const disbursements = await getDisbursementHistory(params);
                set((state) => ({
                    ...state,
                    disbursements,
                }));
                return { disbursements };
            } finally {
                set((state) => ({
                    ...state,
                    getDisbursementHistoryLoading: false,
                    initiateFilter: false
                }));
            }
        },
        searchDisbursementHistory: async () => {
            set((state) => ({
                ...state,
                getDisbursementHistoryLoading: true
            }));
            try {
                const params = `query=${encodeURIComponent(searchInput)}`;
                const disbursements = await getDisbursementHistory(params);
                set((state) => ({
                    ...state,
                    disbursements,
                }));
                return { disbursements };
            } finally {
                set((state) => ({
                    ...state,
                    getDisbursementHistoryLoading: false,
                    initiateSearch: false
                }));
            }
        },
        handleLoaderVisibility: (visibility) => {
            set((state) => ({
                ...state,
                getCollectiontHistoryLoading: visibility,
                getDisbursementHistoryLoading: visibility,
            }));
        },
        handleReset: () => {
            set((state) => ({
                ...state,
                selectionRange: initialDateDate,
                showFilter: false,
                initiateFilter: false
            }));
        },
    })
);


export default useFilter;