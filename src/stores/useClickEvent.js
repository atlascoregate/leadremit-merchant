import { create } from "zustand";
import { persist } from "zustand/middleware";

const initialState = {
    selectedItem: null,
    rehydrated: false,
};

const useClickEvent = create(persist(
    (set, get) => ({
        ...initialState,
        handleClick: (item) => {
            set((state) => ({
                ...state,
                selectedItem: item,
            }));
        },
        setRehydrated: () => set({ rehydrated: true }),
    }),
    {
        name: "selectedItem",
        whitelist: ["selectedItem"],
        onRehydrateStorage: () => (state) => {
            state.setRehydrated();
        },
    }
));

export default useClickEvent;
