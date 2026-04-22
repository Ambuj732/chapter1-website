"use client";
import { useRouter } from "next/navigation";
import React from "react";
import { AiFillCloseCircle } from "react-icons/ai";
import { BsFillCheckCircleFill } from "react-icons/bs";

interface PlanItem {
  label?: string;
  active?: boolean;
}

const PlanBox = ({
  title,
  id,
  plan,
  handleOpen,
  showMore,
  price,
  deletePrice,
  period,
}: {
  title: string;
  id: string;
  price?: number;
  deletePrice?: number;
  period?: string;
  plan: PlanItem[];
  handleOpen: () => void;
  showMore: boolean;
}) => {
  const visibleItems = showMore ? plan : plan.slice(0, 6);
  const router = useRouter();
  const handleBuyNow = () => {
    // router.push(`/payment?planDetails=${id}`);
    window.location.replace("https://app.chapter1.finance/signUp");
  };
  return (
    <div className="w-full mb-1">
      <div className="bg-Border p-3 mb-2">
        <h3 className="text-[20px] font-semibold capitalize text-darkText text-center ">
          {title}
        </h3>
        <h3 className="text-[20px] font-semibold capitalize text-darkText text-center mb-2">
          {price ? (
            <span className="flex items-baseline justify-center gap-x-1 flex-wrap">
              <span className="text-[22px] font-bold text-[--color]">
                ₹ {price}
              </span>
              <span className="text-[13px] font-medium text-green border border-green rounded-full px-3">
                {period}
              </span>
              <del className="text-[16px] font-normal text-gray-400 ms-1">
                {deletePrice ? `₹ ${deletePrice}` : ""}
              </del>
              <span className="text-[13px] font-normal text-darkText">
                + GST
              </span>
            </span>
          ) : (
            <span className="flex items-baseline justify-center gap-x-1 flex-wrap">
              <del className="text-[16px] font-normal text-gray-400">
                {deletePrice ? `₹ ${deletePrice}` : ""}
              </del>
              <span className="text-[13px] font-normal text-darkText">
                + GST
              </span>
            </span>
          )}
        </h3>
        {/* <a
          href="#"
          className="uppercase text-font14 text-green font-medium mb-2 text-center flex mx-auto justify-center hover:text-greenBlue"
        >
          learn more
        </a> */}
        {Number(price) > 0 ? (
          <div className="flex items-center justify-center w-full gap-x-2">
            <button
              type="button"
              className="button !px-3 !text-font13 !py-[6px]"
              onClick={handleBuyNow}
            >
              Buy Now
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-center w-full gap-x-2">
            <button
              type="button"
              className="button !px-3 !text-font13 !py-[6px]"
              onClick={() => {
                router.push("/contact");
              }}
            >
              Contact Us
            </button>
          </div>
        )}
      </div>

      {visibleItems.map((item, index) => (
        <div
          className={`bg-tableHover mb-2 px-3 py-[6px] h-[45px] border border-Border/60  items-center ${
            item.active ? "flex" : "hidden md:flex"
          }`}
          key={index}
        >
          <div className="flex items-center justify-start w-full gap-x-3">
            <div
              className={`max-w-[28px] h-[28px] w-full rounded-full flex items-center justify-center ${
                item.active ? "bg-green/20" : "bg-error/20"
              }`}
            >
              {item.active ? (
                <BsFillCheckCircleFill className="text-green size-[18px]" />
              ) : (
                <AiFillCloseCircle className="text-error size-[18px]" />
              )}
            </div>
            <h5
              className={`text-darkText text-[15px] font-medium capitalize flex `}
            >
              {item.label}
            </h5>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PlanBox;
