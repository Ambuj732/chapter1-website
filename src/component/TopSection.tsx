"use client";
import effort from "@/img/effortless.png";
import Image from "next/image";
import Link from "next/link";
import Decorator from "./Decorator";

function TopSection() {
  return (
    <div className="bg-[--white] w-full pb-0 p-4 md:py-10 mt-[70px]">
      <div className="container max-w-screen-xl py-0 md:py-5 relative px-0 md:px-4 mx-auto overflow-x-hidden">
        <div className="grid grid-cols-12 items-center gap-x-6">
          <div className="col-span-full md:col-span-6 md:order-1 order-2">
            <div className="w-full mb-5 ">
              <h5 className="text-[--green] text-font18 font-semibold mb-2 flex items-center gap-x-3 justify-center md:justify-start">
                <Image
                  src={effort}
                  width={27}
                  height={27}
                  alt="effort"
                  decoding="sync"
                  loading="eager"
                  fetchPriority="high"
                />
                Effortless Financial Management
              </h5>
              <h1 className="text-[25px] leading-[35px] md:text-[35px] md:leading-[45px] lg:text-[50px] lg:leading-[60px] xl:text-[60px] xl:leading-[70px] text-[--color] mb-2 lg:mb-5 font-extrabold uppercase text-center md:text-start">
                Transform Your Business with <br />
                <span className="text-[--green]">CHAPTER .1</span>
              </h1>
              <p className="text-font16 text-[--color] leading-[25px] font-normal max-w-[550px] w-full text-center md:text-start">
                CHAPTER.1 Drive business operations with innovative, scalable
                solutions that increase collaboration and efficiency. Designed
                for existing enterprises and businesses, our tools integrate
                seamlessly to empower growth and success.
              </p>
              <div className="flex justify-center md:justify-start items-center gap-x-4 w-full mt-8">
                <Link href="contact" className="button">
                  Get a demo now
                </Link>
              </div>
            </div>
          </div>
          <div className="col-span-full md:col-span-6 md:order-2 order-1">
            <div className="w-full">
              <Decorator />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopSection;
