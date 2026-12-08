
import React from 'react';

const Pagination = ({
  page,
  totalPages,
  setPage,
}) => {

  if (totalPages <= 1) {
    return null;
  }




  return (
    <div className="mt-8 min-h-8 w-full flex items-center justify-center gap-4">

      <button
        disabled={page === 1}
        onClick={() => {
          
          setPage((prev) => prev - 1);
        }
          
        }
      >
        Previous
      </button>

      <span>
        {page} / {totalPages}
      </span>

      <button
        disabled={page === totalPages}
        onClick={() => {
          
          setPage((prev) => prev + 1)
        }
        }
      >
        Next
      </button>

    </div>
  );
};

export default Pagination;