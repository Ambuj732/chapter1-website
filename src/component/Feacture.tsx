"use client";
import React, { useEffect } from "react";
import MainTitle from "./MainTitle";
import Image from "next/image";
import module from "@/img/model.png";
import ben3 from "@/img/Benefit-3.png";
import tracking from "@/img/tracking.png";
import report from "@/img/reports.png";
import management from "@/img/management.png";
import ui from "@/img/ui.png";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Benefits from "./Benefits";

gsap.registerPlugin(ScrollTrigger);

function Feacture() {
  useEffect(() => {
    const elements = document.querySelectorAll(".menu-item1");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              entry.target,
              { opacity: 0, x: -180 },
              { opacity: 1, x: 0, duration: 0.5, stagger: 0.1 },
            );
            observer.unobserve(entry.target); // Unobserve the element after animation
          }
        });
      },
      { threshold: 0.5 }, // Trigger when 50% of the element is visible
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      // Cleanup observer on unmount
      if (observer) {
        elements.forEach((element) => observer.unobserve(element));
      }
    };
  }, []);
  return (
    <div className="bg-[--white] w-full py-3">
      <div className="container max-w-screen-xl py-5 relative px-4 mx-auto overflow-x-hidden">
        <MainTitle
          margin="mb-8"
          title="Modules "
          heading="The Difference We Make"
          details="We save them time, boost their productivity, and deliver meaningful results. Our commitment to accuracy helps clients stay focused on growth."
        />

        <div className="block md:flex w-full items-center relative mb-6 lg:mb-12 min-h-[600px]">
          <div className="w-full md:w-[60%] relative">
            <div className="content menu-item1  ml-0 lg:ml-[180px] mb-5 lg:mb-10 z-[24] relative">
              <div className="bg-[--light-green] max-w-full md:max-w-[360px] lg:max-w-[405px] relative rounded-md px-3 py-2 block text-center md:text-start md:flex justify-start items-center gap-x-5 w-full border border-[--border] before:hidden md:before:block before:content-[''] before:absolute before:h-[15px] before:rounded-full before:w-[15px] before:bg-[--green] before:-right-[6px] before:border-2 before:border-[--white] before:animate-ping1">
                <Image
                  src={report}
                  width={0}
                  height={0}
                  alt=""
                  className="max-w-[50px] w-full text-center mx-auto md:mb-0 mb-4"
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                />
                <div className="relative">
                  <div className="text-[--green] text-font14 uppercase font-extrabold">
                    Smarter Cash Flow Control
                  </div>
                  <p className="text-[--color] text-font13 leading-[22px] font-normal">
                    Manage payments, budgets, and forecasts in one place to keep
                    your cash flow healthy and predictable.
                  </p>
                </div>
              </div>
            </div>
            <div className="content menu-item1 ml-0 lg:ml-[90px] mb-5 lg:mb-10 z-[24] relative">
              <div className="bg-[--light-green] max-w-full md:max-w-[360px] lg:max-w-[405px] rounded-md px-3 py-2 block text-center relative md:text-start md:flex justify-start items-center gap-x-5 w-full border border-[--border] before:hidden md:before:block before:content-[''] before:absolute before:h-[15px] before:rounded-full before:w-[15px] before:bg-[--green] before:-right-[6px] before:border-2 before:border-[--white] before:animate-ping1">
                <Image
                  src={tracking}
                  width={0}
                  height={0}
                  alt=""
                  className="max-w-[50px] w-full text-center mx-auto md:mb-0 mb-4"
                  loading="eager"
                />
                <div className="relative">
                  <div className="text-[--green] text-font14 uppercase font-extrabold">
                    Expense Tracking and Reporting
                  </div>
                  <p className="text-[--color] text-font13 leading-[22px] font-normal">
                    Easily log expenses and generate reports that help control
                    costs and boost profitability.
                  </p>
                </div>
              </div>
            </div>
            <div className="content menu-item1 ml-0 mb-5 lg:mb-10 z-[24] relative">
              <div className="bg-[--light-green] max-w-full md:max-w-[360px] lg:max-w-[405px]  relative rounded-md px-3 py-2 block text-center md:text-start md:flex justify-start items-center gap-x-5 w-full border border-[--border] before:hidden md:before:block before:content-[''] before:absolute before:h-[15px] before:rounded-full before:w-[15px] before:bg-[--green] before:-right-[6px] before:border-2 before:border-[--white] before:animate-ping1">
                <Image
                  src={management}
                  width={0}
                  height={0}
                  alt=""
                  className="max-w-[50px] w-full text-center mx-auto md:mb-0 mb-4"
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                />
                <div className="relative">
                  <div className="text-[--green] text-font14 uppercase font-extrabold">
                    Collaborative Business Growth
                  </div>
                  <p className="text-[--color] text-font13 leading-[22px] font-normal">
                    Enable team collaboration to drive innovation and streamline
                    growth initiatives.
                  </p>
                </div>
              </div>
            </div>
            <div className="content menu-item1 ml-0 lg:ml-[90px] mb-5 lg:mb-10 z-[24] relative">
              <div className="bg-[--light-green] max-w-full md:max-w-[360px] lg:max-w-[405px] relative rounded-md px-3 py-2 block text-center md:text-start md:flex justify-start items-center gap-x-5 w-full border border-[--border] before:hidden md:before:block before:content-[''] before:absolute before:h-[15px] before:rounded-full before:w-[15px] before:bg-[--green] before:-right-[6px] before:border-2 before:border-[--white] before:animate-ping1">
                <Image
                  src={ben3}
                  width={0}
                  height={0}
                  alt=""
                  className="max-w-[50px] w-full text-center mx-auto md:mb-0 mb-4"
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                />
                <div className="relative">
                  <div className="text-[--green] text-font14 uppercase font-extrabold">
                    All Your Data, Always Ready
                  </div>
                  <p className="text-[--color] text-font13 leading-[22px] font-normal">
                    Access your data anytime, anywhere, with secure,
                    synchronized access on multiple devices.
                  </p>
                </div>
              </div>
            </div>
            <div className="content menu-item1 ml-0 lg:ml-[180px] mb-5 md:mb-0 z-[24] relative">
              <div className="bg-[--light-green] max-w-full md:max-w-[360px] lg:max-w-[405px] relative rounded-md px-3 py-2 block text-center md:text-start md:flex justify-start items-center gap-x-5 w-full border border-[--border] before:hidden md:before:block before:content-[''] before:absolute before:h-[15px] before:rounded-full before:w-[15px] before:bg-[--green] before:-right-[6px] before:border-2 before:border-[--white] before:animate-ping1">
                <Image
                  src={ui}
                  width={0}
                  height={0}
                  alt=""
                  className="max-w-[50px] w-full text-center mx-auto md:mb-0 mb-4"
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                />
                <div className="relative">
                  <div className="text-[--green] text-font14 uppercase font-extrabold">
                    Profit More, Spend Less
                  </div>
                  <p className="text-[--color] text-font13 leading-[22px] font-normal">
                    Powerful tools designed to save time, money, and resources,
                    priced just right for your business.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full md:w-[40%] relative">
            <div className="border-l border1 md:min-h-[415px] lg:min-h-[495px] absolute md:-left-3 lg:-left-10 md:-top-[115px] lg:-top-[122px] hidden md:block"></div>

            <div className="border-b border2 max-w-[500px] w-full absolute -left-[77%]  top-1/2 z-20 hidden md:block"></div>

            {/* small left line */}
            <div className="border-l border1 md:min-h-[210px] lg:min-h-[240px] absolute md:-left-12 lg:-left-24 md:-top-3 lg:top-1 hidden md:block"></div>

            {/* second top line */}
            <div className="border-b border2 max-w-[200px] w-full absolute md:-left-[247px] lg:-left-[295px] md:-top-3  lg:top-1 z-20 hidden md:block"></div>

            {/* last bottom line */}
            <div className="border-b border2 max-w-[200px] w-full absolute md:-left-[247px] lg:-left-[295px] md:-bottom-3 lg:bottom-1 z-20 hidden md:block"></div>

            {/* first top line */}
            <div className="border-b border2 max-w-[164px] w-full absolute md:-left-[178px] lg:-left-[205px] md:-top-[115px] lg:-top-[122px] z-20 hidden md:block"></div>

            {/* last bottom line */}
            <div className="border-b border2 max-w-[164px] w-full absolute md:-left-[178px] lg:-left-[205px] md:-bottom-[115px]  lg:-bottom-[122px] z-20 hidden md:block"></div>

            {/* dotted */}
            <span className="w-[12px] h-[12px] bg-[--green] rounded-full absolute top-[48%] md:-left-[18px] lg:-left-[45px] z-20 hidden md:block ping"></span>
            {/* dotted */}
            <span className="w-[12px] h-[12px] bg-[--green] rounded-full absolute top-[48%] md:-left-[54px] lg:-left-[101px] z-20 hidden md:block ping "></span>

            <div className="relative">
              <Image
                src={module}
                width={400}
                height={300}
                alt=""
                className="w-full max-w-[400px]"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
        <Benefits />
      </div>
    </div>
  );
}

export default Feacture;
