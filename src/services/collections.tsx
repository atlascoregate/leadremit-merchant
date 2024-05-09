import api from "@/util/api";
import { apiEndpoints } from "@/util/endpoints";

interface PaymentLinkPayload {
  title: string;
  amount: string;
  description: string;
  redirect_url: string;
}

export async function getCollectionHistory() {
  try {
    const response = await api.get(
      apiEndpoints.collections.GET_COLLECTION_HISTORY
    );
    return response.data.collections;
  } catch (error) {
    throw error;
  }
}

// export async function getCollectionTransactionDetails(id: string) {
//   try {
//     const response = await api.get(
//       apiEndpoints.collections.GET_COLLECTION_HISTORY
//     );

//     const res = id ? response.data.payment_link_transactions : response.data;
//     return res;
//   } catch (error) {
//     throw error;
//   }
// }

export async function getPaymentLinks(getTransactions: boolean, id?: number) {
  const endpoint = getTransactions
    ? `${apiEndpoints.collections.GET_PAYMENT_LINKS}/${id}`
    : apiEndpoints.collections.GET_PAYMENT_LINKS;
  try {
    const response = await api.get(endpoint);

    const res = id ? response.data.payment_link_transactions : response.data;
    return res;
  } catch (error) {
    throw error;
  }
}

export async function addPaymentLink(
  payload: PaymentLinkPayload,
  willUpdate: boolean,
  id: number
) {
  const { CREATE_PAYMENT_LINK, UPDATE_PAYMENT_LINK } = apiEndpoints.collections;

  const endpoint = willUpdate
    ? api.put(`${UPDATE_PAYMENT_LINK}/${id}`, payload)
    : api.post(CREATE_PAYMENT_LINK, payload);

  try {
    const response = await endpoint;
    return response;
  } catch (error) {
    throw error;
  }
}

export async function disablePaymentLink(id: string) {
  try {
    const response = await api.get(
      `${apiEndpoints.collections.UPDATE_PAYMENT_LINK}/${id}/status`
    );
    return response;
  } catch (error) {
    throw error;
  }
}
