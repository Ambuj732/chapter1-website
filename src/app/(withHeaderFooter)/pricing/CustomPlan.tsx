"use client";
import Image from "next/image";
import React from "react";
import { BsFillCheckCircleFill } from "react-icons/bs";
import gstPlaner from "@/img/GstPlanner.png";
import { useRouter } from "next/navigation";
const CustomPlan = ({ ClassName }: { ClassName?: string }) => {
  const router = useRouter();
  return (
    <div
      className={`w-full py-6 bg-tableHover border border-Border px-3 relative h-auto md:h-[370px] ${ClassName}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 items-center h-full">
        <div className="w-full lg:ps-[50px]">
          <div className="text-[--color] text-font30 md:text-[50px] font-bold text-start mb-1">
            14499
          </div>
          <p className="text-font16 font-medium mb-6">
            <span className="text-green">+ GST</span> Unlimited Access
          </p>
          <div className="w-full mb-5">
            <div className="flex items-center gap-x-3 mb-4 w-full">
              <div
                className="max-w-[28px] h-[28px] w-full rounded-full  flex items-center justify-center
                     bg-green/20"
              >
                <BsFillCheckCircleFill className="text-green size-[18px]" />
              </div>
              <h5 className="text-[--color] text-font16 font-medium">
                All Features
              </h5>
            </div>
            <div className="flex items-center gap-x-3 w-full mb-5">
              <div
                className="max-w-[28px] h-[28px] w-full rounded-full  flex items-center justify-center
                     bg-green/20"
              >
                <BsFillCheckCircleFill className="text-green size-[18px]" />
              </div>
              <h5 className="text-[--color] text-font16 font-medium">
                Enterprise Requirement
              </h5>
            </div>
            <div className="flex items-center gap-x-3 w-full">
              <button
                type="button"
                className="button "
                onClick={() => router.push("/contact")}
              >
                get demo now
              </button>
            </div>
          </div>
        </div>
        <div className="w-full flex justify-end">
          <Image
            src={gstPlaner}
            width={0}
            height={0}
            alt=""
            className="max-w-[350px] lg:max-w-[450px] w-full relative md:absolute bottom-0"
          />
        </div>
      </div>
    </div>
  );
};

export default CustomPlan;
