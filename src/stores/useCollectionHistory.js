import { create } from "zustand";
import {
    getCollectionHistory
} from "@/services/collections";
import moment from "moment";

const initialDateDate = {
    startDate: new Date(),
    endDate: new Date(),
    key: "selection",
}

const initialState = {
    getCollectionHistoryLoading: false,
    collections: [],
    pagination: {
        "count": 0,
        "total": 0,
        "per_page": 0,
        "current_page": 1,
        "last_page": 1,
    },
    selectionRange: initialDateDate,
    showFilter: false
};

const formatDate = (date) => {
    return moment(date).format("YYYY-MM-DD");
}

const useCollectionHistory = create(
    (set, get) => ({
        ...initialState,
        fetchCollectionHistory: async (searchParams) => {
            set((state) => ({
                ...state,
                getCollectionHistoryLoading: true
            }));
            try {
                let params;
                if (searchParams) {
                    params = searchParams;
                } else {
                    const { selectionRange } = get();
                    params = {
                        start_date: formatDate(selectionRange.startDate),
                        end_date: formatDate(selectionRange.endDate),
                    };
                }
                const { collections, pagination } = await getCollectionHistory(params);
                set((state) => ({
                    ...state,
                    collections,
                    pagination,
                }));
                return { 
                    collections
                 };
            } finally {
                set((state) => ({
                    ...state,
                    getCollectionHistoryLoading: false,
                }));
            }
        },
    }),
);


export default useCollectionHistory;