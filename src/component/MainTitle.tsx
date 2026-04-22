import Image from "next/image";
import React from "react";
import rightDotted from "@/img/rightDotted.png";
import leftDotted from "@/img/leftDotted.png";
function MainTitle({ title, heading, details, margin }: any) {
  return (
    <div className={`text-center w-full max-w-[750px] mx-auto  ${margin} `}>
      <div className="text-font20 text-[--green] font-extrabold uppercase flex gap-x-8 justify-center items-center mb-5">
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
      </div>
      <div className="text-[22px] leading-[32px] md:text-[30px] md:leading-[40px] font-extrabold text-[--color] uppercase mb-2">
        {heading}
      </div>
      <p
        className={`text-[15px] font-normal text-[--color] leading-[25px] max-w-[500px] w-full flex justify-center mx-auto mb-2`}
      >
        {details}
      </p>
    </div>
  );
}

export default MainTitle;
