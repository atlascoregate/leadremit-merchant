import { create } from "zustand";
import {
  signIn,
  signUp,
  verifyOtp,
  resendOtp,
  resetPassword,
  forgotPassword,
  resetPasswordOtp,
} from "@/services/authentication";
import { persist } from "zustand/middleware";
import Notify from "@/util/notify";
import api from "@/util/api";

const initialState = {
  accessToken: null,
  user: null,
  signInLoading: false,
  signUpLoading: false,
  verifyOtpLoading: false,
  resetPasswordOtpLoading:false,
  resendOtpLoading: false,
  resetPasswordLoading: false,
  forgotPasswordLoading: false,
};

const useAuthentication = create(
  persist(
    (set, get) => ({
      ...initialState,
      signIn: async (payload) => {
        set((state) => ({
          ...state,
          signInLoading: true,
        }));
          const { data , message } = await signIn(payload);
          set((state) => ({
            ...state,
           verify_reference: data.verify_reference,
          }));
          return { verify_reference: data.verify_reference , message }; 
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
      verifyOtp: async (payload) => {
        set((state) => ({
          ...state,
          verifyOtpLoading: true,
        }));
          const { user, token } = await verifyOtp(payload);
          console.log(user,token,"hhggj")
          set((state) => ({
            ...state,
            user,
            accessToken: token,
          }));        
      },
      resetPasswordOtp: async (payload) => {
        set((state) => ({
          ...state,
          resetPasswordOtpLoading: true,
        }));
          const { user, token } = await resetPasswordOtp(payload);
          set((state) => ({
            ...state,
            user,
            accessToken: token,
          }));        
      },
      resendOtp: async (payload) => {
        set((state) => ({
          ...state,
          resendOtpLoading: true,
        }));
          const { redirect } = await resendOtp(payload);
          set((state) => ({
            ...state,
            redirect,
          }));
      },

      forgotPassword: async (payload) => {
        set((state) => ({
          ...state,
          forgotPasswordLoading: true,
        }));
          const { verify_reference } = await forgotPassword(payload);
          set((state) => ({
            ...state,
            verify_reference,
          }));
          return { verify_reference };
      },

      resetPassword: async (payload) => {
        set((state) => ({
          ...state,
          resetPasswordLoading: true,
        }));
        try {
          const { status } = await resetPassword(payload);
          set((state) => ({
            ...state,
            status,
          }));
          Notify.success("Password reset successfully");
          return { status };
        } catch (e) {
          Notify.error(e.message);
        } finally {
          set((state) => ({
            ...state,
            resetPassword: false,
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