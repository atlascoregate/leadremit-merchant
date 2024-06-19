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
