import React, { useEffect } from "react";
import Image from "next/image";
import slider1 from "@/img/slider-1.png";
import slider2 from "@/img/slider-2.png";

import dynamic from "next/dynamic";
import { Options3 } from "@/slider";
const OwlCarousel = dynamic(() => import("react-owl-carousel"), {
  ssr: false,
});
function Decorator() {
  useEffect(() => {
    const addAriaLabels = () => {
      const dots = document.querySelectorAll(".owl-dot");
      dots.forEach((dot, index) => {
        dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
        dot.setAttribute("role", "button");
      });
    };

    setTimeout(addAriaLabels, 500);
  }, []);
  return (
    <OwlCarousel
      className="owl-theme p-4 pb-0 md:p-0"
      {...Options3}
      loop={true}
      nav={false}
      dots={true}
    >
      <div className=" flex justify-center items-center w-full mb-5 md:mb-0">
        <Image
          src={slider1}
          width={525}
          height={490}
          alt="slider"
          className="max-w-[450px] w-full"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />
      </div>
      <div className=" flex justify-center items-center w-full mb-5 md:mb-0">
        <Image
          src={slider2}
          width={525}
          height={490}
          alt="slider"
          className="max-w-[450px] w-full"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />
      </div>
    </OwlCarousel>
  );
}

export default Decorator;
