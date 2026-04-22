import Image from "next/image";
import React from "react";
import whiteDot from "@/img/whiteDotted.png";
const FeactureTop = () => {
  return (
    <div className="bg-[--dark-green] w-full min-h-[320px]">
      <div className="container max-w-screen-xl py-6 lg:py-12 relative px-4 mx-auto ">
        <div className="grid grid-cols-12 items-center gap-x-6">
          <div className="col-span-full md:col-span-9">
            <h1 className="text-font30 leading-[40px] lg:text-font40 lg:leading-[50px] font-extrabold text-[--white] uppercase">
              Building the future starts now
            </h1>
            <p className="text-font16 leading-[25px] font-normal text-[--white] mt-3 max-w-[320px] w-full">
              CHAPTER.1 delivers innovative features designed to simplify
              financial management for businesses of all sizes.
            </p>
          </div>
          <div className="col-span-full md:col-span-3 hidden md:block">
            <div className="w-full flex justify-end">
              <Image
                src={whiteDot}
                width={0}
                height={0}
                alt=""
                className="max-w-[120px] w-full flex justify-end"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeactureTop;
