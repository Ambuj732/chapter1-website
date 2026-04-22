"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ben1 from "@/img/benefit-1.png";
import ben2 from "@/img/benefit-2.png";
import ben3 from "@/img/Benefit-3.png";
import ben4 from "@/img/benefit-4.png";
import ben5 from "@/img/benefit-5.png";
import ben6 from "@/img/benefit-6.png";
import ben7 from "@/img/benefit-7.png";
import ben8 from "@/img/benefit-8.png";

function Benefits() {
  const contentRefs = useRef<HTMLDivElement[]>([]);
  const [activeIndices, setActiveIndices] = useState<number[]>([1]); // First ID active by default
  const sections = [
    {
      id: 1,
      title: "Financial Management",
      description:
        "Generate accurate financial reports in real-time to gain insights into your business’s performance, helping you make informed decisions quickly.",
      image: ben2,
    },
    {
      id: 1,
      title: "Automated Invoicing & Payments",
      description:
        "Automate invoicing, track payments, and manage overdue accounts to ensure timely cash flow and minimize manual errors in your accounting process.",
      image: ben1,
    },
    {
      id: 2,
      title: "Cash Flow Management",
      description:
        "Monitor and optimize your cash flow with tools that track revenue, expenses, and projected cash needs, ensuring your business operates smoothly.",
      image: ben5,
    },
    {
      id: 2,
      title: "Expense Tracking & Control",
      description:
        "Gain visibility over every penny spent and easily track business expenses. Identify areas to reduce costs and improve overall profitability.",
      image: ben3,
    },
    {
      id: 3,
      title: "Tax Compliance & Filing",
      description:
        "Stay tax-compliant with automated calculations and reports that streamline tax filing, reducing errors and ensuring your business.",
      image: ben4,
    },
    {
      id: 3,
      title: "Scalable Accounting Systems",
      description:
        "Adopt accounting systems that grow with your business. Whether you're a startup or an expanding enterprise, our tools scale to meet your evolving needs.",
      image: ben6,
    },
    {
      id: 4,
      title: "Profitability Analysis",
      description:
        "Monitor margins, gross profit, and net income with comprehensive profitability analysis to assess the health of your business and guide decision-making.",
      image: ben7,
    },
    {
      id: 4,
      title: "Financial Dashboard",
      description:
        "Get a clear, real-time view of your business’s financial health with customizable dashboards that display key metrics and KPIs in one place.",
      image: ben8,
    },
  ];

  useEffect(() => {
    const scrollContainer = document.querySelector(".scroll-container");
    if (!scrollContainer) return;

    const handleScroll = () => {
      let visibleIndices: number[] = [];

      contentRefs.current.forEach((ref, index) => {
        if (ref) {
          const rect = ref.getBoundingClientRect();
          const containerRect = (
            scrollContainer as HTMLElement
          ).getBoundingClientRect();

          if (
            rect.top >= containerRect.top &&
            rect.top < containerRect.bottom
          ) {
            visibleIndices.push(sections[index].id);
          }
        }
      });

      setActiveIndices(visibleIndices.slice(0, 4));
    };

    scrollContainer.addEventListener("scroll", handleScroll);

    // Run once to initialize
    handleScroll();

    return () => {
      scrollContainer.removeEventListener("scroll", handleScroll);
    };
    // Only run once on mount/unmount
  }, []);

  return (
    <div className="w-full bg-[--light-green] relative border border-[--border] rounded-md p-2 pt-4 md:p-5 lg:pb-0 mb-4 ">
      <div className="grid grid-cols-12 gap-x-5">
        <div className="col-span-full md:col-span-5 relative lg:col-span-4">
          <div className="text-font22 leading-[32px] md:text-font30 md:leading-[40px] font-extrabold text-[--color] uppercase mb-2">
            Pillars of Brand Growth
          </div>
          <p className="text-font15 font-normal text-[--color] leading-[25px] max-w-[500px] w-full flex justify-center mx-auto mb-2">
            Building a business empire requires more than just a great product
            or service; it demands strategic, efficient, and scalable systems
            that manage every aspect of your business.
          </p>

          <div className="w-full md:flex gap-x-3 absolute bottom-5 hidden ">
            {Array.from(new Set(sections.map((section) => section.id))).map(
              (id) => (
                <span
                  key={id}
                  className={`size-3 rounded-full ${
                    activeIndices.includes(id) ? "bg-[--green]" : "bg-[--brd]"
                  }`}
                ></span>
              ),
            )}
          </div>
        </div>
        <div className="col-span-full md:col-span-7 lg:col-span-8 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-4 overflow-auto max-h-[350px] scroll-container scroll-none">
            {sections.map((section, index) => (
              <div
                ref={(el) => {
                  if (el) contentRefs.current[index] = el;
                }}
                className={`rounded-lg w-full bg-[--white] shadow-md p-4 mb-4 min-h-[215px] group hover:border-b-4 hover:border-[--dark-green] transition-all duration-100 ease-in-out`}
                key={index}
              >
                <div className="w-[55px] h-[55px] rounded-full flex justify-center items-center bg-[--light-green] mb-4 p-2 border border-[--box] group-hover:border-[--dark-green] group-hover:border-dashed">
                  <Image src={section.image} width={0} height={0} alt="" />
                </div>
                <h5 className="text-[--color] text-font16 font-bold leading-[26px] uppercase mb-2">
                  {section.title}
                </h5>
                <p className="text-font14 font-normal text-[--color] leading-[22px]">
                  {section.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Benefits;
