"use client";

import Image from "next/image";
import React, { useCallback, useState } from "react";

import Link from "next/link";
import { services } from "@/lib";
import dynamic from "next/dynamic";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import { Options4 } from "@/slider";

const OwlCarousel = dynamic(() => import("react-owl-carousel"), {
  ssr: false,
});
const FeactureDetails = () => {
  const [CurrentId, setCurrentId] = useState(1);

  const ImgComp = useCallback(() => {
    return (
      <div className="w-full mb-5 relative">
        <OwlCarousel className="owl-theme p-4 md:p-0" {...Options4}>
          {services?.[CurrentId - 1]?.img?.map((item: any, index: any) => (
            <div
              className="w-full border-2 border-[--green] rounded-md mb-4"
              key={index}
            >
              <Image
                src={item}
                width={0}
                height={0}
                alt=""
                className="w-full rounded-md"
              />
            </div>
          ))}
        </OwlCarousel>
      </div>
    );
  }, [CurrentId]);

  return (
    <>
      <div className="container max-w-screen-xl py-10 relative px-4 mx-auto ">
        <div className="grid grid-cols-12 gap-x-4">
          <div className="col-span-full md:col-span-5 lg:col-span-4 xl:col-span-3 h-full">
            <div className="w-full h-auto md:h-full shadow-lg p-3 border border-[--border] mb-5 -mt-28 bg-[--white]">
              <div className="w-full border border-[--border] ">
                <div className="border border-[--border] bg-[--green] px-4 py-2">
                  <div className="text-font18 font-semibold text-[--white] uppercase text-start">
                    KEY FEATURES
                  </div>
                </div>
                <ul className="m-0 p-0 list-none">
                  {services.length > 0 &&
                    services.map((feature: any, index: any) => (
                      <li
                        className={`border-b border-[--border] px-4 py-2 text-font15 font-medium text-[--color] cursor-pointer hover:bg-[--light-green] transition-all duration-300 ${
                          CurrentId === feature.id
                            ? "bg-[--light-green]"
                            : "bg-white"
                        }`}
                        key={index}
                        onClick={() => {
                          setCurrentId(feature.id);
                        }}
                      >
                        {feature.servicename}
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="col-span-full md:col-span-7 lg:col-span-8 xl:col-span-9">
            <div className="w-full mt-0 md:-mt-[220px] pl-0 md:pl-5 lg:pl-10">
              <ImgComp />
              <h3 className="text-font25 leading-[35px] capitalize md:text-font30 md:leading-[40px] lg:text-[35px] lg:leading-[45px] text-[--color] font-extrabold mb-4 w-full">
                {services?.[CurrentId - 1]?.servicesTitle}
              </h3>
              {services?.[CurrentId - 1]?.description1?.map(
                (feature: any, index: any) => (
                  <div key={index}>
                    <p className="text-[--color] text-font16 font-normal leading-[26px] text-justify mb-4">
                      {feature.it}
                    </p>
                  </div>
                )
              )}
              <button className="mt-4">
                <Link href={"/contact"} className="button !px-5 !py-3 w-full">
                  Get a demo now
                </Link>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FeactureDetails;
