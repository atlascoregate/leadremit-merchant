import api from "@/util/api";
import { apiEndpoints } from "@/util/endpoints";

export async function getAPICredentials() {
  try {
    const response = await api.get(
      apiEndpoints.settings.GET_API_CREDENTIALS
    );
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function generateAccessKey() {
  try {
    const response = await api.post(
      apiEndpoints.settings.GENERATE_ACCESS_KEY
    );
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function generateEncrytionKey() {
  try {
    const response = await api.post(
      apiEndpoints.settings.GENERATE_ENCRYPTION_KEY
    );
    return response.data;
  } catch (error) {
    throw error;
  }
}

