import { create } from "zustand";
import { persist } from "zustand/middleware";

const initialState = {
    selectedItem: null,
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
    }),
    {
        name: "selectedItem",
        whitelist: ["selectedItem"],
        getStorage: () => localStorage,
    }
));

export default useClickEvent;