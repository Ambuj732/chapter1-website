import React, { useState } from "react";
import { BiSkipNext, BiSkipPrevious } from "react-icons/bi";
import { AiFillFastBackward, AiFillFastForward } from "react-icons/ai";
import { twMerge } from "tailwind-merge";

const Pagination = ({
  totalPages,
  pageNumber,
  setPageNumber,
  totalRows,
  pageRows,
}: {
  totalPages: number;
  pageNumber: number;
  totalRows: number;
  pageRows: number;
  setPageNumber: (number: number) => void;
  paginationClassname?: string;
}) => {
  const [ModalPaginate, setModalPaginate] = useState(false);
  const [PageNumberByModal, setPageNumberByModal] = useState(0);
  const pagination = [];

  // Define the range around the current page
  let rangeStart = pageNumber - 1;
  let rangeEnd = pageNumber + 1;

  // Ensure range is within bounds
  if (rangeStart < 1) {
    rangeStart = 1;
    rangeEnd = Math.min(3, totalPages);
  } else if (rangeEnd > totalPages) {
    rangeEnd = totalPages;
    rangeStart = Math.max(totalPages - 2, 1);
  }

  // Add first page button if applicable
  if (rangeStart > 1) {
    pagination.push(
      <button
        key={1}
        onClick={(e) => {
          e.stopPropagation();
          setPageNumber(1);
        }}
        className={`min-h-[30px] min-w-[30px] ${
          pageNumber === 1 ? `text-greenBlue font-bold bg-background` : ""
        } text-black flex justify-center items-center hover:bg-background py-1 px-1 text-small focus:outline-none md:min-w-[30px] `}
      >
        1
      </button>
    );
    if (rangeStart > 2) {
      pagination.push(
        <span key="ellipsis1" className="mx-1">
          ...
        </span>
      );
    }
  }

  // Add the page buttons in the range around the current page
  for (let i = rangeStart; i <= rangeEnd; i++) {
    pagination.push(
      <button
        key={i}
        onClick={(e) => {
          e.stopPropagation();
          setPageNumber(i);
        }}
        className={`min-h-[30px] min-w-[30px] ${
          pageNumber === i ? `text-greenBlue font-bold bg-background` : ""
        } text-black flex justify-center items-center hover:bg-background py-1 px-1 text-small focus:outline-none md:min-w-[30px] `}
      >
        {i}
      </button>
    );
  }

  // Add last page button if applicable
  if (rangeEnd < totalPages) {
    if (rangeEnd < totalPages - 1) {
      pagination.push(
        <span key="ellipsis2" className="mx-1">
          ...
        </span>
      );
    }
    pagination.push(
      <button
        key={totalPages}
        onClick={(e) => {
          e.stopPropagation();
          setPageNumber(totalPages);
        }}
        className={`h-[30px] w-[30px] ${
          pageNumber === totalPages
            ? `text-greenBlue font-bold bg-background`
            : ""
        } text-black flex justify-center items-center hover:bg-background py-1 px-1 text-small focus:outline-none hover:text-white `}
      >
        {totalPages}
      </button>
    );
  }

  return (
    <div
      className={twMerge(
        `flex justify-between items-center border-t border-humberActive px-2 md:px-3 py-1`
      )}
    >
      <div
        className={`${
          totalPages > 0 ? "hidden" : ""
        } sm:block sm:opacity-100 text-start`}
      >
        {totalPages > 0 ? (
          <p className="text-small text-darkText py-2">
            Showing {pageNumber} - {pageRows} of {totalRows} results
          </p>
        ) : (
          <p className="text-small text-darkText py-2">No data found</p>
        )}
      </div>

      <div className="flex justify-end items-center gap-2 min-h-[37px]">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setPageNumber(1);
          }}
          disabled={pageNumber === 1}
          className={twMerge(
            ` bg-greenBlue text-white py-2 px-2 inline-flex justify-center items-center gap-x-1.5 text-small hover:bg-green  focus:outline-none focus:bg-green h-[30px] w-[30px] `,
            totalPages > 0 ? "" : "hidden"
          )}
        >
          {/* Prev */}
          <AiFillFastBackward className="text-white text-xs font-medium " />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setPageNumber(pageNumber - 1);
          }}
          disabled={pageNumber === 1}
          className={twMerge(
            `py-2 px-2 text-white bg-greenBlue inline-flex justify-center items-center gap-x-1.5 text-small hover:bg-green  focus:outline-none focus:bg-green h-[30px] w-[30px] `,
            totalPages > 0 ? "" : "hidden"
          )}
        >
          {/* Prev */}
          <BiSkipPrevious className="text-white text-medium font-medium" />
        </button>

        <div
          className=" flex justify-start items-center gap-1"
          onDoubleClick={() => {
            if (totalPages > 0) {
              setModalPaginate(!ModalPaginate);
            } else {
              null;
            }
          }}
        >
          {pagination}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setPageNumber(pageNumber + 1);
          }}
          disabled={pageNumber === totalPages}
          className={twMerge(
            `py-2 px-2 text-white  bg-greenBlue inline-flex justify-center items-center gap-x-1.5 text-small hover:bg-green  focus:outline-none focus:bg-green h-[30px] w-[30px] `,
            totalPages > 0 ? "" : "hidden"
          )}
        >
          <BiSkipNext className="text-white text-medium font-medium " />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setPageNumber(totalPages);
          }}
          disabled={pageNumber === totalPages}
          className={twMerge(
            `h-[30px] w-[30px] py-2  bg-greenBlue text-white px-2 inline-flex justify-center items-center hover:bg-green gap-x-1.5 text-small  focus:outline-none focus:bg-green `,
            totalPages > 0 ? "" : "hidden"
          )}
        >
          <AiFillFastForward className=" text-white text-xs font-medium" />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
