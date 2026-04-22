import Image from "next/image";
import React from "react";
import rightDotted from "@/img/rightDotted.png";
import leftDotted from "@/img/leftDotted.png";

const Title = ({ title, heading, details, margin }: any) => {
  return (
    <div className={`text-center w-full max-w-[750px] mx-auto  ${margin} `}>
      <h5 className="text-font19 md:text-font30 text-[--green] font-extrabold uppercase flex gap-x-10 justify-center items-center mb-5">
        <Image
          src={leftDotted}
          width={45}
          height={45}
          alt="dot-icon"
          loading="eager"
          className="max-w-[45px] w-full"
        />
        {title}
        <Image
          src={rightDotted}
          width={45}
          height={45}
          alt="dot-icon"
          loading="eager"
          className="max-w-[45px] w-full"
        />
      </h5>
      <h1 className="text-font22 leading-[32px] md:text-font30 md:leading-[40px] font-extrabold text-[--color] uppercase mb-2">
        {heading}
      </h1>
      <p className="text-font15 font-normal text-[--color] leading-[25px] mb-2">
        {details}
      </p>
    </div>
  );
};

export default Title;
