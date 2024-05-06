import api from "@/util/api";
import { apiEndpoints } from "@/util/endpoints";

interface PaymentLinkPayload {
  title: string;
  amount: string;
  description: string;
  redirect_url: string;
}

export async function getPaymentLinks() {
  try {
    const response = await api.get(
      apiEndpoints.collections.GET_PAYMENT_LINKS
    );
    return response.data.payment_links;
  } catch (error) {
    throw error;
  }
}

export async function addPaymentLink(payload: PaymentLinkPayload) {
  try {
    const response = await api.post(
      apiEndpoints.collections.CREATE_PAYMENT_LINK, payload
    );
    return response;
  } catch (error) {
    throw error;
  }
}