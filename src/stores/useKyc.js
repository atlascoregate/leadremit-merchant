import { create } from "zustand";
import {
  getKycMethods,
  getKyc,
  createKyc,
} from "@/services/authentication";
import { persist } from "zustand/middleware";
import api from "@/util/api";

const initialState = {
  getKycLoading: false,
  getKycMethodsLoading: false,
  createKycLoading: false,
};

const useKyc = create(
  persist(
    (set, get) => ({
      ...initialState,
      createKyc: async (payload) => {
        set((state) => ({
          ...state,
          createKycLoading: true,
        }));
        const { data, message } = await createKyc(payload);
        set((state) => ({
          ...state,
        }));
        return {  };
      },
      getKyc: async () => {
        set((state) => ({
          ...state,
          getKycLoading: true,
        }));
        const { data, message } = await getKyc();
        set((state) => ({
          ...state,
         
        }));
        return {  };
      },
      getKycMethods: async (payload) => {
        set((state) => ({
          ...state,
          getKycMethodsLoading: true,
        }));
        const { data, message } = await getKycMethods(payload);
        set((state) => ({
          ...state,
         
        }));
        return {
          
        };
      },
    }),
    {
      name: "kyc",
      whitelist: [],
      getStorage: () => localStorage,
    }
  )
);

useKyc.subscribe((state) => {
  api.defaults.headers.common.Authorization = `Bearer ${state.accessToken}`;
});

export default useKyc;