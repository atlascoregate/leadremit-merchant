import { ReactNode } from "react";

interface TableProps {
  columns: any[];
  children: ReactNode;
  className?: string;
}

const Table: React.FC<TableProps> = ({
  columns,
  children,
  className,
}) => {

  return (
    <div className="overflow-x-scroll">
      <table className={`table w-full ${className}`}>
        <thead>
          <tr className="openSansBold text-white sarepayGrey text-sm uppercase">
            {columns.map((column: any, index: number) => (
              <th key={index} className="text-left p-5 bg-[#f5f8fa]">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
};

export default Table;
