import Image from "next/image";
import React from "react";
import dotted from "@/img/leftDotted.png";
import rightDotted from "@/img/rightDotted.png";
import smarter from "@/img/smarter.png";
import { smarterData } from "@/lib";
import Link from "next/link";
const SmartSolution = () => {
  return (
    <div className="w-full -mb-[3px]">
      <div className="container max-w-screen-xl relative px-4 mx-auto overflow-x-hidden">
        <div className="text-center mb-5 md:mb-8 xl:mb-16 w-full max-w-[450px] mx-auto ">
          <div className="text-font20 text-[--green] font-extrabold uppercase flex gap-x-8 justify-center items-center mb-5">
            <Image
              src={dotted}
              width={0}
              height={0}
              alt=""
              className="max-w-[45px] w-full"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
            aBOUT US
            <Image
              src={rightDotted}
              width={0}
              height={0}
              alt=""
              className="max-w-[45px] w-full"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
          </div>
          <div className="text-font22 leading-[32px] md:text-font30 md:leading-[40px] font-extrabold text-[--color] uppercase mb-2">
            Driving Success with Smart Solutions
          </div>
        </div>
        <div className="grid grid-cols-12 items-center gap-x-2">
          <div className="col-span-full md:col-span-6 lg:col-span-6">
            <div className="w-full mb-8">
              <p className="text-font16 text-[--color] font-normal leading-[26px] mb-8 text-justify">
                {smarterData[0].character}
              </p>
              <p className="text-font16 text-[--color] font-normal leading-[26px] mb-4 text-justify">
                {smarterData[0].character01}
              </p>
              <Link href={"/about"}>
                <button type="button" className="button">
                  {" "}
                  View more{" "}
                </button>
              </Link>
            </div>
          </div>
          <div className="col-span-full h-full md:col-span-6 lg:col-span-6 relative">
            <div className="w-full ">
              <Image
                src={smarter}
                width={600}
                height={500}
                alt=""
                className="w-full max-w-[600px] relative md:absolute bottom-0 left-0 right-0"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartSolution;
