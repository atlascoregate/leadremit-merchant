import React from "react";

interface TableColumn {
  key: string;
  title: string;
}

interface TableProps {
  data: any[];
  columns: TableColumn[];
}

const Table: React.FC<TableProps> = ({ data, columns }) => {
  return (
    <table className="table w-full">
      <thead>
        <tr className="openSansBold text-white sarepayGrey text-sm">
          {columns.map((column) => (
            <th key={column.key}>{column.title}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, index) => (
          <tr key={index}>
            {columns.map((column) => (
              <td key={`${column.key}-${index}`}>{row[column.key]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;
