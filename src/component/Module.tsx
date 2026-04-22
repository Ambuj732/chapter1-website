"use client";

import React, { useEffect, useRef } from "react";
import MainTitle from "./MainTitle";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Image from "next/image";
import feature1 from "@/img/feature-1.png";
import feature2 from "@/img/feature-2.png";
import feature3 from "@/img/feature-3.png";
import feature4 from "@/img/feature-4.png";
import feature5 from "@/img/feature-5.png";
import { feature } from "../lib";
import Link from "next/link";
// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

function Module() {
  const featureRefs: any = useRef([]); // Ref for each feature section

  useEffect(() => {
    featureRefs.current.forEach((section: any, index: number) => {
      const direction = index % 2 === 0 ? -100 : 100; // Alternate animation direction

      gsap.fromTo(
        section,
        { opacity: 0, x: direction },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section, // Element to watch
            start: "top 80%", // When the top of the section is 80% from the top of the viewport
            toggleActions: "play none none none", // Play animation when scrolled into view
          },
        },
      );
    });
  }, []);

  return (
    <div className="bg-[--light-green] w-full py-3 md:pt-7">
      <div className="container max-w-screen-xl py-5 relative px-4 mx-auto overflow-x-hidden">
        <MainTitle
          margin="mb-8"
          title="KEY FEATURES"
          heading="Building the future starts now"
          details="CHAPTER.1 delivers innovative features designed to simplify financial management for businesses of all sizes."
        />

        {/* First Feature */}
        <div
          className="grid grid-cols-1 items-center md:grid-cols-2 md:gap-x-[40px] mb-6 lg:gap-x-[80px] mt-7 lg:mt-12"
          ref={(el: any) => (featureRefs.current[0] = el)} // Ref for first feature
        >
          <div className="bg-[--box] w-full rounded-xl px-5 py-5 flex mx-auto justify-center md:mb-0 mb-4 items-center h-auto lg:h-[388px]">
            <Image
              src={feature1}
              width={362}
              height={349}
              alt="feature1"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
          </div>
          <div className="w-full flex justify-center">
            <div className="w-full  max-w-[430px]">
              <div className="w-full">
                <div className="text-[--green] text-font22 leading-[33px] md:text-font30 md:leading-[40px] mb-2 font-bold uppercase">
                  {feature[0].featureTitle}
                </div>
                <p className="text-font16 font-normal leading-[25px] text-[--color] text-justify mb-5">
                  {feature[0].featureDescription}
                </p>
                <Link href={"/feature"} className="button !px-5">
                  view more
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Second Feature */}
        <div
          className="grid grid-cols-1 items-center md:grid-cols-2 md:gap-x-[40px] mb-6 lg:gap-x-[80px]"
          ref={(el: any) => (featureRefs.current[1] = el)} // Ref for second feature
        >
          <div className="w-full flex justify-center order-2 md:order-1">
            <div className="w-full  max-w-[430px]">
              <div className="w-full">
                <div className="text-[--green] text-font22 leading-[33px] md:text-font30 md:leading-[40px] mb-2 font-bold uppercase">
                  {feature[1].featureTitle}
                </div>
                <p className="text-font15 font-normal leading-[25px] text-[--color] text-justify mb-5">
                  {feature[1].featureDescription}
                </p>
                <Link href={"/feature"} className="button !px-5">
                  view more
                </Link>
              </div>
            </div>
          </div>
          <div className="bg-[--box] w-full rounded-xl p-5 lg:p-8 flex mx-auto justify-center md:mb-0 mb-4 order-1 md:order-2 items-center h-auto lg:h-[388px]">
            <Image
              src={feature2}
              width={362}
              height={349}
              alt="feature2"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
          </div>
        </div>

        {/* Third Feature */}
        <div
          className="grid grid-cols-1 items-center md:grid-cols-2 md:gap-x-[40px] mb-6 lg:gap-x-[80px]"
          ref={(el: any) => (featureRefs.current[2] = el)} // Ref for third feature
        >
          <div className="bg-[--box] w-full rounded-xl px-5 py-5 flex mx-auto justify-center md:mb-0 mb-4 items-center h-auto lg:h-[388px]">
            <Image
              src={feature3}
              width={362}
              height={349}
              alt="feature3"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
          </div>

          <div className="w-full flex justify-center">
            <div className="w-full  max-w-[430px]">
              <div className="w-full">
                <div className="text-[--green] text-font22 leading-[33px] md:text-font30 md:leading-[40px] mb-2 font-bold uppercase">
                  {feature[2].featureTitle}
                </div>
                <p className="text-font15 font-normal leading-[25px] text-[--color] text-justify mb-5">
                  {feature[2].featureDescription}
                </p>
                <Link href={"/feature"} className="button !px-5">
                  view more
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* four Feature */}
        <div
          className="grid grid-cols-1 items-center md:grid-cols-2 md:gap-x-[40px] mb-6 lg:gap-x-[80px]"
          ref={(el: any) => (featureRefs.current[3] = el)} // Ref for second feature
        >
          <div className="w-full flex justify-center order-2 md:order-1">
            <div className="w-full  max-w-[430px]">
              <div className="w-full">
                <div className="text-[--green] text-font22 leading-[33px] md:text-font30 md:leading-[40px] mb-2 font-bold uppercase">
                  {feature[3].featureTitle}
                </div>
                <p className="text-font15 font-normal leading-[25px] text-[--color] text-justify mb-5">
                  {feature[3].featureDescription}
                </p>
                <Link href={"/feature"} className="button !px-5">
                  view more
                </Link>
              </div>
            </div>
          </div>
          <div className="bg-[--box] w-full rounded-xl p-5 lg:p-8 flex mx-auto justify-center md:mb-0 mb-4 order-1 md:order-2 items-center h-auto lg:h-[388px]">
            <Image
              src={feature4}
              width={362}
              height={349}
              alt="feature4"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
          </div>
        </div>

        {/* five Feature */}
        <div
          className="grid grid-cols-1 items-center md:grid-cols-2 md:gap-x-[40px] mb-6 lg:gap-x-[80px]"
          ref={(el: any) => (featureRefs.current[4] = el)} // Ref for third feature
        >
          <div className="bg-[--box] w-full rounded-xl px-5 py-5 flex mx-auto justify-center md:mb-0 mb-4 items-center h-auto lg:h-[388px]">
            <Image
              src={feature5}
              width={362}
              height={349}
              alt="feature5"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
          </div>

          <div className="w-full flex justify-center">
            <div className="w-full  max-w-[430px]">
              <div className="w-full">
                <div className="text-[--green] text-font22 leading-[33px] md:text-font30 md:leading-[40px] mb-2 font-bold uppercase">
                  {feature[4].featureTitle}
                </div>
                <p className="text-font15 font-normal leading-[25px] text-[--color] text-justify mb-5">
                  {feature[4].featureDescription}
                </p>
                <Link href={"/feature"} className="button !px-5">
                  view more
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Module;
