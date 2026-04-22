import smarter from "@/img/smarter.png";
import { smarterData } from "@/lib";
import Image from "next/image";
const SmarterTools = () => {
  return (
    <>
      <div className="w-full max-w-[900px] mx-auto text-center mt-0 lg:mt-7 mb-10">
        <div className="text-[25px] leading-[35px] md:text-font40 md:leading-[50px] lg:text-[50px] lg:leading-[60px] xl:text-[60px] xl:leading-[70px] text-[--color] mb-5 font-extrabold uppercase text-center">
          {smarterData[0].text}
          <span className="text-[--green]"> {smarterData[0].span}</span>
        </div>
        <p className="md:text-font22 text-font18 leading-[28px] text-[--color] md:leading-[29px] font-normal max-w-[750px] mx-auto">
          {smarterData[0].smarterDescription}
        </p>
      </div>
      <div className="w-full rounded-t-lg bg-[--light-green] relative border-b-[3px] border-[--color] mb-10 p-4 md:p-8 !pb-0">
        <div className="grid grid-cols-1 md:grid-cols-2 items-end">
          <div className="w-full relative mb-6">
            <p className="text-font18 text-[--color] font-normal leading-[28px] mb-8 text-justify">
              {smarterData[0].character}
            </p>
            <p className="text-font18 text-[--color] font-normal leading-[28px] text-justify">
              {smarterData[0].character01}
            </p>
          </div>
          <div className="w-full flex justify-end h-full relative">
            <Image
              src={smarter}
              width={0}
              height={0}
              alt=""
              className="w-full max-w-[570px]  text-right xl:relative md:absolute -bottom-[3px]"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SmarterTools;
