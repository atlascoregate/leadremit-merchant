import api from "@/util/api";

export async function getSubAccountHistory(filter?: any) {
  try {
    const response = await api.get('/merchant/subaccounts', { params: filter });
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
export async function updateSubAccountAmount(payload: any) {
  try {
    const response = await api.put(`/merchant/subaccounts/${payload.id}/update`, payload);
    return response;
  } catch (error) {
    throw error;
  }
}
export async function changeModeToLive(payload: any) {
  try {
    const response = await api.put(`/merchant/subaccounts/${payload.id}/live`, payload);
    return response;
  } catch (error) {
    throw error;
  }
}
export async function deactivateSubAccount(payload: any) {
  try {
    const response = await api.delete(`/merchant/subaccounts/${payload.id}`, payload);
    return response;
  } catch (error) {
    throw error;
  }
}
