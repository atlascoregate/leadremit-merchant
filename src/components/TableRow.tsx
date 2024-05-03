import { useRouter } from "next/router";
import Image from "next/image";

interface TableProps {
  numbering: number;
  item: any;
  hasAction?: boolean;
}

const TableRow: React.FC<TableProps> = ({ numbering, item, hasAction }) => {
  const router = useRouter();

  return (
    <tr className="border-b last:border-none border-grey-200">
     <td className="text-sm px-5 py-6">{numbering + 1}</td>
       {Object.entries(item).map(([key, value]: any) => (
        <td key={key} className="text-sm px-5 py-6">
         {value}
        </td>
      ))}

      {hasAction && (
        <td
          className="text-sm px-5 py-6"
          onClick={() =>
            router.push(`/dashboard/your-business/settlement-history/${item.id}`)
          }
        >
          <Image
            src="/images/eye-on-dark.svg"
            className="cursor-pointer"
            alt="Eye Icon"
            width={24}
            height={24}
            priority
          />
        </td>
      )} 
    </tr>
  );
};

export default TableRow;
