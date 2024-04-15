import { create } from "zustand";
import {
  signIn,
  signUp,
  verifyOtp,
  resendOtp,
  resetPassword,
  verifyResetPassword,
  forgotPassword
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
  resendOtpLoading: false,
  resetPasswordLoading: false,
  verifyResetPasswordLoading: false,
  resetPasswordLoading: false,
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
        try {
          const { verify_reference , status} = await signIn(payload);
          set((state) => ({
            ...state,
            verify_reference,
            status,
          }));
       
          Notify.success("Customer successfully logged in");
        
          return {verify_reference,status};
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
      verifyOtp: async (payload, callback) => {
        set((state) => ({
          ...state,
          verifyOtpLoading: true,
        }));
        try {
          const { user, token } = await verifyOtp(payload);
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
            verifyOtpLoading: false,
          }));
        }
      },
      resendOtp: async (payload, callback) => {
        set((state) => ({
          ...state,
          resendOtpLoading: true,
        }));
        try {
          const { user, token } = await resendOtp();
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
            resendOtpLoading: false,
          }));
        }
      },

      forgotPassword: async (payload, callback) => {
        set((state) => ({
          ...state,
          forgotPasswordLoading: true,
        }));
        try {
          const { user, token } = await forgotPassword(payload);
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
            forgotPasswordLoading: false,
          }));
        }
      },

      resetPassword: async (payload, callback) => {
        set((state) => ({
          ...state,
          resetPasswordLoading: true,
        }));
        try {
          const { user, token } = await resetPassword(payload);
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
            resetPasswordLoading: false,
          }));
        }
      },


      verifyResetPassword: async (payload, callback) => {
        set((state) => ({
          ...state,
          verifyResetPasswordLoading: true,
        }));
        try {
          const { user, token } = await verifyResetPassword(payload);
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
            verifyResetPasswordLoading: false,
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