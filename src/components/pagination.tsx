// components/Pagination.tsx
import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  return (
    <div className="flex justify-end items-center gap-2 mt-4">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`px-4 py-2 border rounded-md ${currentPage === 1 ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} bg-white border-gray-300 hover:bg-gray-100 transition-colors duration-150`}
      >
        &lt;
      </button>

      {pageNumbers.map((page) => (
        <button
          key={page}
          onClick={() => handlePageChange(page)}
          className={`px-4 py-2 border rounded-md ${page === currentPage ? 'bg-blue-500 text-[red] border-blue-500' : 'bg-white text-blue-500 border-blue-500'} transition-colors duration-150 hover:bg-blue-100`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`px-4 py-2 border rounded-md ${currentPage === totalPages ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} bg-white border-gray-300 hover:bg-gray-100 transition-colors duration-150`}
      >
        &gt;
      </button>
    </div>
  );
};

export default Pagination;
