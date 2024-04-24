import api from "@/util/api";
import { apiEndpoints } from "@/util/endpoints";

export async function getBanks() {
  try {
    const response = await api.get(
      apiEndpoints.banks.GET_BANKS
    );
    return response.data.banks;
  } catch (error) {
    throw error;
  }
}