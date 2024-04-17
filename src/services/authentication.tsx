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

export async function verifyOtp(payload: any) {
  try {
    const response = await api.post(`${baseUrl}/auth/otp/process/${payload.verify_reference}`, payload);
    return response;
  } catch (error) {
    throw error;
  }
}

export async function forgotPassword(payload: any) {
  try {
    const response = await api.post(`${baseUrl}/auth/forgot-password`, payload);
    return response;
  } catch (error) {
    throw error;
  }
}

export async function forgotPasswordOtp(payload: any) {
  try {
    const response = await api.post(`${baseUrl}/auth/password/otp/process/${payload.verify_reference}`, payload);
    return response;
  } catch (error) {
    throw error;
  }
}

export async function newPassword(payload: any) {
  try {
    const response = await api.post(`${baseUrl}/auth/reset-password`, payload);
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

export async function signUp(payload: any) {
  try {
    const response = await api.post(`${baseUrl}/auth/register`, payload);
    return response;
  } catch (error) {
    throw error;
  }
}




