import { create } from "zustand";
import {
    getSettlementHistory
} from "@/services/transaction";
import moment from "moment";

const initialDateDate = {
    startDate: new Date(),
    endDate: new Date(),
    key: "selection",
}

const initialState = {
    getSettlementHistoryLoading: false,
    settlements: [],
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

const useSettlementHistory = create(
    (set, get) => ({
        ...initialState,
        fetchSettlementsHistory: async (searchParams) => {
            set((state) => ({
                ...state,
                getSettlementHistoryLoading: true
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
                const { settlements, pagination } = await getSettlementHistory(params);
                set((state) => ({
                    ...state,
                    settlements,
                    pagination,
                }));
                return { 
                    settlements
                 };
            } finally {
                set((state) => ({
                    ...state,
                    getSettlementHistoryLoading: false,
                }));
            }
        },
    }),
);


export default useSettlementHistory;