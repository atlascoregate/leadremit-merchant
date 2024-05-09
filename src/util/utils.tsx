import Notify from "./notify";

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

export default function humanize(str:string) {
  return str.replace(/[-_]/g, " ");
}

export const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    Notify.success("Copied!");
  } catch (error) {
    console.error("Unable to copy text to clipboard:", error);
  }
};

export const colorText = (element: any, hasBackground: boolean) => {
  let style = "";

  if (element === 1) {
    style = `text-success ${hasBackground ? "bg-[#E9F7EF]" : ""}`;
  } else {
    style = `text-danger ${hasBackground ? "!bg-[#ffdfdf]" : ""}`;
  }
  return style;
};