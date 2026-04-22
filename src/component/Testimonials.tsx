"use client";
import React from "react";
import MainTitle from "./MainTitle";
import { IoMdStar } from "react-icons/io";
import Image from "next/image";
import test from "@/img/Testimonial/test1.jpg";
import dynamic from "next/dynamic";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import { testimonials } from "@/lib";
import { Options1 } from "@/slider";

const OwlCarousel = dynamic(() => import("react-owl-carousel"), {
  ssr: false,
});

function Testimonials() {
  return (
    <div className="bg-[--white] w-full md:py-7">
      <div className="container max-w-screen-xl py-5 relative px-4 mx-auto overflow-x-hidden">
        <MainTitle
          title="Testimonials"
          heading="Our happy users"
          details="See how our solutions have helped businesses grow. Real stories from happy clients who trust us to make a difference."
          margin="mb-8"
        />
      </div>
      <OwlCarousel className="owl-theme p-4 md:p-0" {...Options1}>
        {testimonials.map((item, index) => (
          <div className="item1" key={index}>
            <div className="w-full border border-[--border] rounded-lg p-5 shadow-md mb-4">
              <div className="w-full">
                <div className="flex justify-start gap-x-4 mb-3">
                  <div className="bg-[--white] rounded-md border-2 max-w-[100px] w-full border-[--green] shadow-sm overflow-hidden mb-2 md:mb-0">
                    <Image
                      src={test}
                      width={100}
                      height={100}
                      alt={item.name}
                      className="w-full rounded-md"
                    />
                  </div>
                  <div className="relative">
                    <p className="text-font16 font-semibold text-[--color]">
                      {item.name}
                    </p>
                    <p className="text-font12 font-normal text-[--color] mb-2">
                      {item.title}
                    </p>
                    <ul>
                      <li className="inline-block mr-1">
                        <IoMdStar className="size-5 text-[--green]" />
                      </li>
                      <li className="inline-block mr-1">
                        <IoMdStar className="size-5 text-[--green]" />
                      </li>
                      <li className="inline-block mr-1">
                        <IoMdStar className="size-5 text-[--green]" />
                      </li>
                      <li className="inline-block mr-1">
                        <IoMdStar className="size-5 text-[--green]" />
                      </li>
                      <li className="inline-block mr-1">
                        <IoMdStar className="size-5 text-[--green]" />
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="relative">
                  <h5 className="text-font16 font-semibold uppercase text-[--color] mb-2">
                    {item.testiname}
                  </h5>
                  <p className="text-font14 font-normal text-[--color]">
                    {item.descriptions}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </OwlCarousel>
    </div>
  );
}

export default Testimonials;
