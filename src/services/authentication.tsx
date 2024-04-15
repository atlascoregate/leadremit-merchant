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


export function signUp(payload:any) {
  return api.post(`${baseUrl}/auth/register`,payload);
}

export function verifyOtp(payload:any) {
  return api.post(`${baseUrl}/auth/otp/process/${payload.verify_reference}`,payload);
}

export function resendOtp() {
  return api.get(`${baseUrl}/auth/otp/resend/PRW39ELVYCBMA4Q`);
}

export function forgotPassword(payload:any) {
  return api.post(`${baseUrl}/auth/forgot-password`,payload);
}

export function resetPassword(payload:any) {
  return api.post(`${baseUrl}/auth/reset-password`,payload);
}

export function verifyResetPassword(payload:any) {
  return api.post(`${baseUrl}/auth/password/otp/process/78NUHBAJY5E9KP1`,payload);
}


