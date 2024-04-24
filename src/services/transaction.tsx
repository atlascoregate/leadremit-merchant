import api from "@/util/api";
import { apiEndpoints } from "@/util/endpoints";

export async function getWalletBalances() {
  try {
    const response = await api.get(
      apiEndpoints.transaction.GET_BALANCE
    );
    return response;
  } catch (error) {
    throw error;
  }
}

export async function populateCharts() {
  try {
    const response = await api.get(
      apiEndpoints.transaction.GET_TRANSACTIONS
    );
    return response.data.transactions;
  } catch (error) {
    throw error;
  }
}

export async function getSettlementAccounts() {
  try {
    const response = await api.get(
      apiEndpoints.transaction.GET_SETTLEMENT_ACCOUNTS
    );
    return response.data.accounts;
  } catch (error) {
    throw error;
  }
}

export async function addSettlementAccount() {
  try {
    const response = await api.post(
      apiEndpoints.transaction.ADD_SETTLEMENT_ACCOUNT
    );
    return response;
  } catch (error) {
    throw error;
  }
}

export async function getSettlementHistory() {
  try {
    const response = await api.get(
      apiEndpoints.transaction.GET_SETTLEMENT_HISTORY
    );
    return response.data.settlements;
  } catch (error) {
    throw error;
  }
}
