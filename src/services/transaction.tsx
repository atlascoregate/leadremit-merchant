import env from "@/config/env";
import api from "@/util/api";

const { baseUrl } = env;

export async function getWalletBalances() {
  const auth = localStorage.getItem("auth")!;
  const parsedAuth = JSON.parse(auth);
  const config = {
    headers: {
      Authorization: `Bearer ${parsedAuth.state.accessToken}`,
    },
  };
  try {
    const response = await api.get(
      `${baseUrl}/merchant/dashboard/balance`,
      config
    );
    return response;
  } catch (error) {
    throw error;
  }
}

export async function populateCharts() {
  const auth = localStorage.getItem("auth")!;
  const parsedAuth = JSON.parse(auth);
  const config = {
    headers: {
      Authorization: `Bearer ${parsedAuth.state.accessToken}`,
    },
  };
  try {
    const response = await api.get(
      `${baseUrl}/merchant/dashboard/transactions`,
      config
    );
    return response.data.transactions;
  } catch (error) {
    throw error;
  }
}
