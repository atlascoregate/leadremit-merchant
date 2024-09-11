import { toast } from "sonner";
import Cookies from "js-cookie";
import moment from "moment";

export const capitalizeFirstLetter = (word: string) => {
  if (word?.length === 0) {
    return word;
  }

  const firstLetter = word?.[0].toUpperCase();
  const restOfString = word?.slice(1);

  return `${firstLetter}${restOfString}`;
};

export const formattedBalance = {
  style: "decimal",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
};

export const numberWithCommas = (number: string | number | undefined) => {
  return number?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

export default function humanize(str: string) {
  return str.replace(/[-_]/g, " ");
}

export const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    notifySuccess("Copied!");
  } catch (error) {
    console.error("Unable to copy text to clipboard:", error);
  }
};

export const notifyError = (errorMessage: string) => {
  return toast.error(errorMessage);
};

export const notifySuccess = (successMessage: string) => {
  return toast.success(successMessage);
};

export const getToken = () => {
  return Cookies.get("accessToken");
};

export const removeCommasFromValue = (value: string) => {
  return value?.replace(/,/g, "");
};

export const handleLogOut = async () => {
  try {
    Cookies.remove("accessToken");
    localStorage.clear();
    window.location.href = "/onboarding/sign-in";
  } catch (error) {
    notifyError("Log Out Failed");
  }
};

export const truncateText = (text:any, length = 20) => {
  if (!text) return "N/A";
  return text.length > length ? text.substring(0, length) + '...' : text;
};

export const downloadFile = (url:string) => {
  window.location.href = url;
}

export const formatDate = (date:any) => {
  return moment(date).format("YYYY-MM-DD");
}

export const formatDateTime = (dateTimeString:any) => {
  return moment(dateTimeString).format('MMMM Do, YYYY, h:mm:ss A'); 
}

