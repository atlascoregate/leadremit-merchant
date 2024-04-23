import { ReactNode } from "react";


interface TableProps {
  columns: any[];
  children: ReactNode;
  className?: string;
}

const Table: React.FC<TableProps> = ({ columns, children, className }) => {
  return (
    <table className={`table w-full ${className}`}>
      <thead>
        <tr className="openSansBold text-white sarepayGrey text-sm uppercase">
          {columns.map((column: any, index: number) => (
            <th key={index}>{column}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {children}
      </tbody>
    </table>
  );
};

export default Table;
