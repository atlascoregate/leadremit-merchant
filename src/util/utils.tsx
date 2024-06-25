import { toast } from "sonner";
import Cookies from "js-cookie";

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

export const removeCookies = (keysToRemove: any[]) => {
  keysToRemove.forEach((key) => {
    Cookies.remove(key);
  });
};

export const getToken = () => {
  return Cookies.get("accessToken");
};

export const handleLogOut = async () => {
  try {
    Cookies.remove("accessToken");
    localStorage.clear();
    notifySuccess("Logged Out");
    window.location.href = "/onboarding/sign-in";
  } catch (error) {
    notifyError("Log Out Failed");
  }
};
