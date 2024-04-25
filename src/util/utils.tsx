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