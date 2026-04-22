import React from "react";
import { FaCheck } from "react-icons/fa";
import blog from "@/img/blog/blog-1.jpg";
import Image from "next/image";
import { IoMdClose } from "react-icons/io";
const PopModal = ({
  popmodel,
  setPopmodel,
}: {
  popmodel: any;
  setPopmodel: any;
}) => {
  return (
    <>
      {popmodel && (
        <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className=" p-4 max-h-full">
            <div className="relative bg-white p-4 w-full max-w-[550px]  rounded">
              <div className="flex justify-end">
                <div
                  className="w-[28px] h-[28px] bg-[--green] flex items-center justify-center  mb-4 cursor-pointer"
                  onClick={() => {
                    setPopmodel(!setPopmodel);
                  }}
                >
                  <IoMdClose className="text-[--white] text-font15" />
                </div>
              </div>

              <div className="border border-[--border] w-full mb-4">
                <div className="border-b border-[--border] p-3">
                  <div className="flex items-center justify-start mb-4 gap-x-3">
                    <div className="w-[28px] h-[28px] bg-[--green] flex items-center justify-center rounded-full">
                      <FaCheck className="text-[--white] text-font13" />
                    </div>
                    <p className="text-font16 font-normal text-[--color]">
                      April 3, 2025
                    </p>
                  </div>
                  <h4 className="text-font19 font-extrabold text-[--green] uppercase leading-[29px]">
                    Financial Management
                  </h4>
                  <p className="text-font16 font-normal text-[--color] leading-[26px]">
                    Generate accurate financial reports in real-time to gain
                    insights into your business’s performance, helping you make
                    informed decisions quickly.
                  </p>
                </div>
                <div className="w-full p-2">
                  <Image
                    src={blog}
                    width={0}
                    height={0}
                    alt=""
                    className="w-full "
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PopModal;
