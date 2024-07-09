import env from "@/config/env";
import api from "@/util/api";

const { baseUrl } = env;

export async function signIn(payload: any) {
  try {
    const response = await api.post('/auth/login', payload);
    return response;
  } catch (error) {
    throw error;
  }
}

export async function verifyOtp(payload: any) {
  try {
    const response = await api.post(`/auth/otp/process/${payload.verify_reference}`, payload);
    return response;
  } catch (error) {
    throw error;
  }
}

export async function forgotPassword(payload: any) {
  try {
    const response = await api.post('/auth/forgot-password', payload);
    return response;
  } catch (error) {
    throw error;
  }
}

export async function forgotPasswordOtp(payload: any) {
  try {
    const response = await api.post(`/auth/password/otp/process/${payload.verify_reference}`, payload);
    return response;
  } catch (error) {
    throw error;
  }
}

export async function newPassword(payload: any) {
  try {
    const response = await api.post('/auth/reset-password', payload);
    return response;
  } catch (error) {
    throw error;
  }
}

export async function resendOtp(verify_reference: any) {
  try {
    const response = await api.get(`/auth/otp/resend/${verify_reference}`);
    return response;
  } catch (error) {
    throw error;
  }
}

export async function signUp(payload: any) {
  try {
    const response = await api.post('/auth/register', payload);
    return response;
  } catch (error) {
    throw error;
  }
}

export async function logout() {
  try {
    const response = await api.get('/auth/logout');
    return response;
  } catch (error) {
    throw error;
  }
}

export async function verifyEmail(token: any) {
  try {
    const response = await api.get(`/auth/verify/${token}`);
    return response;
  } catch (error) {
    throw error;
  }
}




