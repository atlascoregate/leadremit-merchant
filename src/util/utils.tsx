import { toast } from "sonner";
import Cookies from "js-cookie";
import moment from "moment";
import * as Yup from 'yup';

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

// Define the list of Nigerian phone number prefixes
const nigerianPhonePrefixes = [
  // MTN prefixes
  '0703', '0706', '0803', '0806', '0810', '0813', '0814', '0816', '0903', '0906', '0913',
  // Airtel prefixes
  '0701', '0708', '0802', '0808', '0812', '0901', '0902', '0904', '0907', '0912',
  // 9mobile prefixes
  '0809', '0817', '0818', '0908', '0909',
  // Glo prefixes
  '0705', '0805', '0807', '0811', '0815', '0905',
  // Other Nigerian numbers can also be added here
];

const nigerianPhoneNumberRegex = new RegExp(
  `^(\\+234|234|0)?(${nigerianPhonePrefixes.join('|')})\\d{7}$`
);

// Create a reusable Yup validation schema for Nigerian phone numbers
export const nigerianPhoneNumberSchema = Yup.string()
  .required('Phone number is required!')
  .matches(
    nigerianPhoneNumberRegex,
    'Please enter a valid Nigerian phone number.'
  );

