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
    const response = await api.post(`${baseUrl}/merchant/kyc/requests/store`, payload,
      { headers: { "Content-Type": "multipart/form-data" } }
    );
    return response;
  } catch (error) {
    throw error;
  }
}

export async function getKyc() {
  try {
    const response = await api.get(`${baseUrl}/merchant/kyc/request`);
    return response;
  } catch (error) {
    throw error;
  }
}

export async function uploadKycFile(payload: any) {
  try {
    const response = await api.post(`${baseUrl}/utilities/upload`, payload,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
    return response;
  } catch (error) {
    throw error;
  }
}







