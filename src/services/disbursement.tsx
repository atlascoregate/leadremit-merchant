import api from "@/util/api";
import env from "@/config/env";
import { apiEndpoints } from "@/util/endpoints";


const { baseUrl } = env;

export async function getDisbursementHistory(params?: string) {
  try {
    const response = await api.get(
      `${apiEndpoints.disbursements.GET_DISBURSEMENT_HISTORY}${
        params ? `?${params}` : ""
      }`
    );
    return response.data.disbursements;
  } catch (error) {
    throw error;
  }
}

export async function addDisbursement(payload: any) {
  try {
    const response = await api.post('/merchant/disbursements/interbank', payload);
    return response;
  } catch (error) {
    throw error;
  }
}

export async function verifyDisbursementOtp(payload: any) {
  try {
    const response = await api.post(`/merchant/disbursements/interbank/complete`, payload);
    return response;
  } catch (error) {
    throw error;
  }
}

export async function viewDisbursement(id: any) {
  try {
    const response = await api.get(`/merchant/disbursements/${id}`);
    return response;
  } catch (error) {
    throw error;
  }
}
export async function uploadKycFile(payload: any) {
  try {
    const response = await api.post(`/utilities/upload`, payload);
    return response;
  } catch (error) {
    throw error;
  }
}
