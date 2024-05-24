import api from "@/util/api";
import env from "@/config/env";

const { baseUrl } = env;

export async function getSubAccountHistory(filter: any) {
  try {
    const response = await api.get(`${baseUrl}/merchant/subaccounts`, { params: filter });
    return response;
  } catch (error) {
    throw error;
  }
}

export async function postSubAccountAmount(payload: any) {
    try {
      const response = await api.post('/merchant/subaccounts/store', payload);
      return response;
    } catch (error) {
      throw error;
    }
  }
