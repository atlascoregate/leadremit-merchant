import { create } from "zustand";
import { getSettlementHistory, getSettlementBreakdown } from "@/services/transaction"
import { persist } from "zustand/middleware";

const initialState = {
    getSettlementHistoryLoading: false,
    selectedItem: null,
};

const useSettlementHistory = create(persist(
    (set, get) => ({
        ...initialState,
        getSettlementHistory: async () => {
            set((state) => ({
                ...state,
                getSettlementHistoryLoading: true
            }));
            try {
                const settlements = await getSettlementHistory();
                set((state) => ({
                    ...state,
                    settlements,
                }));
                return { settlements };
            } finally {
                set((state) => ({
                    ...state,
                    getSettlementHistoryLoading: false
                }));
            }
        },
        handleClick: (item) => {
            set((state) => ({
                ...state,
                selectedItem: item
            }));
        },
        getSettlementBreakdown: async (id) => {
            set((state) => ({
                ...state,
                getSettlementBreakdownLoading: true
            }));
            try {
                const settlementRefs = await getSettlementBreakdown(id);
                set((state) => ({
                    ...state,
                    settlementRefs,
                }));
                return { settlementRefs };
            } finally {
                set((state) => ({
                    ...state,
                    getSettlementBreakdownLoading: false
                }));
            }
        },
    }),
    {
        name: "selectedItem",
        whitelist: ["selectedItem"],
        getStorage: () => localStorage,
    }
)
);


export default useSettlementHistory;