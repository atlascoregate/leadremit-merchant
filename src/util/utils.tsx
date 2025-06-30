import { toast } from "sonner";
import Cookies from "js-cookie";
import moment from "moment";
import * as Yup from "yup";

export const capitalizeFirstLetter = (sentence: string) => {
  if (!sentence) {
    return sentence;
  }

  return sentence
    .split(" ")
    .map((word) => {
      if (word.length === 0) {
        return word;
      }
      const firstLetter = word[0].toUpperCase();
      const restOfString = word.slice(1).toLowerCase();
      return `${firstLetter}${restOfString}`;
    })
    .join(" ");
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

export const truncateText = (text: any, length = 20) => {
  if (!text) return "N/A";
  return text.length > length ? text.substring(0, length) + "..." : text;
};

export const downloadFile = (url: string) => {
  window.location.href = url;
};

export const formatDate = (date: any) => {
  return moment(date).format("YYYY-MM-DD");
};

export const formatDateTime = (dateTimeString: any) => {
  return moment(dateTimeString).format("MMMM Do, YYYY, h:mm:ss A");
};

const nigerianPhonePrefixes = [
  // MTN prefixes
  "703", "706", "803", "806", "810", "813", "814", "816", "903", "906", "913", "916",
  // Airtel prefixes
  "701", "708", "802", "808", "812", "901", "902", "904", "907", "912",
  // 9mobile prefixes
  "809", "817", "818", "908", "909",
  // Glo prefixes
  "705", "805", "807", "811", "815", "905", "915",
 // Other prefixes
  "702", "704", "705", "706", "707", "709",
];

const nigerianPhoneNumberRegex = new RegExp(
  `^\\+234(${nigerianPhonePrefixes.join("|")})\\d{7}$`
);

export const nigerianPhoneNumberSchema = Yup.string()
  .required("Phone number is required!")
  .transform(function (value) {
    let normalizedValue = value.replace(/\s|-/g, "");

    if (!normalizedValue.startsWith("+234")) {
      if (normalizedValue.startsWith("0")) {
        normalizedValue = `+234${normalizedValue.slice(1)}`;
      } else {
        normalizedValue = `+234${normalizedValue}`;
      }
    }

    return normalizedValue;
  })
  .matches(
    nigerianPhoneNumberRegex,
    "Please enter a valid Nigerian phone number."
  );
