import {create} from "zustand";
import {
  login,
} from "@/services/authentication";
import { persist } from "zustand/middleware";
import Notify from "@/util/Notify";
import api from "@/util/api";

const initialState = {
  accessToken: null,
  user: null,
  loginLoading: false,
};

const useAuthentication = create(
  persist(
    (set, get) => ({
      ...initialState,
      login: async (payload, callback) => {
        set((state) => ({
          ...state,
          loginLoading: true,
        }));
        try {
          const { user, token } = await login(payload);
          set((state) => ({
            ...state,
            user,
            accessToken: token,
          }));

          Notify.success("Customer successfully logged in");
          callback();
        } catch (e) {
          Notify.error(e.message);
        } finally {
          set((state) => ({
            ...state,
            loginLoading: false,
          }));
        }
      },
    }),
    {
      name: "auth",
      whitelist: ["user", "accessToken"],
      getStorage: () => localStorage,
    }
  )
);

useAuthentication.subscribe((state) => {
  api.defaults.headers.common.Authorization = `Bearer ${state.accessToken}`;
});

export default useAuthentication;