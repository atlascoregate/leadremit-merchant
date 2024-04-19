import env from "@/config/env";
import api from "@/util/api";

const { baseUrl } = env;

export async function getKycMethods() {
  try {
    const response = await api.get(`${baseUrl}/merchant/kyc/methods`);
    return response;
  } catch (error) {
    throw error;
  }
}

export async function createKyc(payload: any) {
  try {
    const response = await api.post(`${baseUrl}/merchant/kyc/requests/store`, payload);
    return response;
  } catch (error) {
    throw error;
  }
}

export async function getKyc() {
  try {
    const bearerToken =localStorage.getItem; 
    const response = await api.get(`${baseUrl}/merchant/kyc/request`, {
      headers: {
        Authorization: `Bearer ${bearerToken}`
      }
    });
    return response;
  } catch (error) {
    throw error;
  }
}







