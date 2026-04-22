"use client";
import dotted from "@/img/dotted-title.png";
import Image from "next/image";
const PageTitle = ({ titleName }: any) => {
  return (
    <div className="bg-[--dark-green] w-full">
      <div className="container max-w-screen-xl py-6 lg:py-10 relative px-4 mx-auto overflow-x-hidden">
        <div className="flex items-center justify-between text-center w-full">
          <Image
            src={dotted}
            width={0}
            height={0}
            alt=""
            className="md:w-full w-[35px] md:max-w-[60px]"
          />
          <h1 className="md:text-font40 text-[--white] md:font-extrabold uppercase text-font22 font-semibold">
            {titleName}
          </h1>
          <Image
            src={dotted}
            width={0}
            height={0}
            alt=""
            className="md:w-full w-[35px] md:max-w-[60px]"
          />
        </div>
      </div>
    </div>
  );
};

export default PageTitle;
