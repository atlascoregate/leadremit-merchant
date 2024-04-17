import env from "@/config/env";
import api from "@/util/api";

const { baseUrl } = env;

export async function signIn(payload: any) {
  try {
    const response = await api.post(`${baseUrl}/auth/login`, payload);
    return response;
  } catch (error) {
    throw error;
  }
}

export function signUp(payload: any) {
  return api.post(`${baseUrl}/auth/register`, payload);
}

export async function verifyOtp(payload: any) {
  try {
    const response = await api.post(`${baseUrl}/auth/otp/process/${payload.verify_reference}`, payload);
    return response;
  } catch (error) {
    throw error;
  }
}

export async function resetPasswordOtp(payload: any) {
  try {
    const response = await api.post(`${baseUrl}/auth/password/otp/process/${payload.verify_reference}`, payload);
    return response;
  } catch (error) {
    throw error;
  }
}

export async function resendOtp(verify_reference: any) {
  try {
    const response = await api.get(`${baseUrl}/auth/otp/resend/${verify_reference}`);
    return response;
  } catch (error) {
    throw error;
  }
}

export function forgotPassword(payload: any) {
  return api.post(`${baseUrl}/auth/forgot-password`, payload);
}

export async function resetPassword(payload: any) {
  try {
    const response = await api.post(`${baseUrl}/auth/reset-password`, payload);
    return response;
  } catch (error) {
    throw error;
  }
}




