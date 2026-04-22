"use client"; // Ensure this is running on the client-side

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import ben1 from "@/img/benefites1.svg";
import ben2 from "@/img/benefites2.svg";
import ben3 from "@/img/benefites3.svg";
import ben4 from "@/img/benefites4.svg";
import ben5 from "@/img/benefites5.svg";
import ben6 from "@/img/benefites6.svg";
import ben7 from "@/img/benefites7.svg";
import ben8 from "@/img/benefites8.svg";
import { RiArrowLeftSFill, RiArrowRightSFill } from "react-icons/ri";

function Benefits() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const items = [
    {
      image: ben2,
      title: "Financial Management",
      description:
        "Generate accurate financial reports in real-time to gain insights into your business’s performance, helping you make informed decisions quickly.",
    },
    {
      image: ben1,
      title: "Automated Invoicing & Payments",
      description:
        "Automate invoicing, track payments, and manage overdue accounts to ensure timely cash flow and minimize manual errors in your accounting process.",
    },
    {
      image: ben5,
      title: "Cash Flow Management",
      description:
        "Monitor and optimize your cash flow with tools that track revenue, expenses, and projected cash needs, ensuring your business operates smoothly.",
    },
    {
      image: ben3,
      title: "Expense Tracking & Control",
      description:
        "Gain visibility over every penny spent and easily track business expenses. Identify areas to reduce costs and improve overall profitability.",
    },
    {
      image: ben4,
      title: "Tax Compliance & Filing",
      description:
        "Stay tax-compliant with automated calculations and reports that streamline tax filing, reducing errors and ensuring your business.",
    },
    {
      image: ben6,
      title: "Scalable Accounting Systems",
      description:
        "Adopt accounting systems that grow with your business. Whether you're a startup or an expanding enterprise, our tools scale to meet your evolving needs.",
    },
    {
      image: ben7,
      title: "Profitability Analysis",
      description:
        "Monitor margins, gross profit, and net income with comprehensive profitability analysis to assess the health of your business and guide decision-making.",
    },
    {
      image: ben8,
      title: "Financial Dashboard",
      description:
        "Get a clear, real-time view of your business’s financial health with customizable dashboards that display key metrics and KPIs in one place.",
    },
  ];

  const scrollToItem = (index: number) => {
    const container = scrollContainerRef.current;
    if (!container) return; // Null check

    const itemHeight = container.scrollHeight / items.length; // Calculate height of one item
    const targetScrollPosition = index * itemHeight;

    gsap.to(container, {
      scrollTop: targetScrollPosition,
      duration: 0.8,
      ease: "power2.out",
    });
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % items.length;
    setCurrentIndex(nextIndex);
    scrollToItem(nextIndex);
  };

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    setCurrentIndex(prevIndex);
    scrollToItem(prevIndex);
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return; // Null check before adding listeners

    let startY = 0;
    let isTouching = false;

    const handleTouchStart = (e: TouchEvent) => {
      isTouching = true;
      startY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isTouching) return;

      const currentY = e.touches[0].clientY;
      const deltaY = startY - currentY;

      if (deltaY > 50) {
        handleNext(); // Swipe up
        isTouching = false;
      } else if (deltaY < -50) {
        handlePrev(); // Swipe down
        isTouching = false;
      }
    };

    const handleTouchEnd = () => {
      isTouching = false;
    };

    container.addEventListener("touchstart", handleTouchStart);
    container.addEventListener("touchmove", handleTouchMove);
    container.addEventListener("touchend", handleTouchEnd);

    return () => {
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
    };
  }, [currentIndex, handleNext, handlePrev]);

  return (
    <div className="w-full bg-[--light-green] border border-[--border] rounded-md p-2 pt-4 md:p-5 lg:pb-0 mb-4">
      <div className="grid grid-cols-12 gap-x-5">
        <div className="col-span-full md:col-span-5 lg:col-span-4 relative">
          <h1 className="text-font22 leading-[32px] md:text-font30 md:leading-[40px] font-extrabold text-[--color] uppercase mb-2">
            Pillars of Brand Growth
          </h1>
          <p className="text-font15 font-normal text-[--color] leading-[25px] max-w-[500px] w-full flex justify-center mx-auto mb-2">
            Building a business empire requires more than just a great product
            or service; it demands strategic, efficient, and scalable systems
            that manage every aspect of your business.
          </p>
          <div className="w-full absolute bottom-0 mb-4 md:flex justify-center items-center gap-x-5 hidden">
            <button
              type="button"
              className="bg-transparent border border-[--dark-green] text-[--dark-green] px-1 py-1 transition-all duration-300 hover:bg-[--green] hover:text-[--white]"
              onClick={handlePrev}
            >
              <RiArrowLeftSFill className="size-6" />
            </button>
            <button
              type="button"
              className="bg-transparent border border-[--dark-green] text-[--dark-green] px-1 py-1 transition-all duration-300 hover:bg-[--green] hover:text-[--white]"
              onClick={handleNext}
            >
              <RiArrowRightSFill className="size-6" />
            </button>
          </div>
        </div>
        <div
          className="col-span-full md:col-span-7 lg:col-span-8 max-h-[460px] overflow-hidden"
          ref={scrollContainerRef}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-4">
            {items.map((item, index) => (
              <div
                className="rounded-lg w-full bg-[--white] shadow-md p-4 mb-4 hover:border-b-4 hover:border-[--dark-green] min-h-[215px] group"
                key={index}
              >
                <div className="w-[55px] h-[55px] rounded-full flex justify-center items-center bg-[--light-green] mb-4 p-2 border border-[--box] group-hover:border-[--dark-green] group-hover:border-dashed">
                  <Image
                    src={item.image}
                    width={0}
                    height={0}
                    alt={item.title}
                  />
                </div>
                <h3 className="text-[--color] text-font16 font-bold leading-[26px] uppercase mb-2">
                  {item.title}
                </h3>
                <p className="text-font14 font-normal text-[--color] leading-[22px]">
                  {item.description}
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
