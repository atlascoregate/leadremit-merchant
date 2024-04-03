import {create} from "zustand";
import {
  signIn,
  signUp,
} from "@/services/authentication";
import { persist } from "zustand/middleware";
import Notify from "@/util/Notify";
import api from "@/util/api";

const initialState = {
  accessToken: null,
  user: null,
  signInLoading: false,
  signUpLoading: false,
};

const useAuthentication = create(
  persist(
    (set, get) => ({
      ...initialState,
      signIn: async (payload, callback) => {
        set((state) => ({
          ...state,
          signInLoading: true,
        }));
        try {
          const { user, token } = await signIn(payload);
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
            signInLoading: false,
          }));
        }
      },
      signUp: async (payload, callback) => {
        set((state) => ({
          ...state,
          signUpLoading: true,
        }));
        try {
          const { user, token } = await signUp(payload);
          set((state) => ({
            ...state,
            user,
            accessToken: token,
          }));

          Notify.success("Customer successfully signed up");
          callback();
        } catch (e) {
          Notify.error(e.message);
        } finally {
          set((state) => ({
            ...state,
            signUpLoading: false,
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