"use client";
import one from "@/img/one.png";
import Image from "next/image";
import { useEffect, useState } from "react";

const TeamFriendly = () => {
  const [visibleBox, setVisibleBox] = useState(0);

  useEffect(() => {
    const timeouts = [
      setTimeout(() => setVisibleBox(1), 200),
      setTimeout(() => setVisibleBox(2), 600),
      setTimeout(() => setVisibleBox(3), 1000),
    ];

    return () => timeouts.forEach(clearTimeout); // Cleanup timeouts on unmount
  }, []);

  return (
    <div className="w-full p-0 md:py-8">
      <div className="container max-w-screen-xl p-4 md:p-8 relative mx-auto overflow-x-hidden bg-[--tblhover]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
          <div className="w-full mb-5 md:mb-0">
            <div className="text-font22 leading-[32px] md:text-font30 md:leading-[40px] text-[--color] lg:text-[43px] lg:leading-[53px] font-extrabold mb-5 md:mb-7 uppercase max-w-[600px] w-full">
              Our Solutions Start Here! Connect with Our
              <span className="text-[--green]"> Experts</span> Today!
            </div>
            <p className="text-font16 leading-[26px] font-normal text-[--color] mb-2 md:mb-4 max-w-[500px] w-full">
              Your financial journey deserves a partner who understands. Let’s
              simplify, strategize, and set your business up for unstoppable
              growth.{" "}
            </p>
            <p className="text-font16  leading-[26px] font-normal text-[--color] mb-2 md:mb-4 max-w-[450px] w-full">
              Reach out and let’s make your story unforgettable!..
            </p>
          </div>
          <div className="w-full flex items-center justify-center md:justify-end">
            {/* Outer Box */}
            <div
              className={`w-full max-w-[300px] min-h-[300px] p-2 border-[7px] border-brd/5 bg-[--boxbg] flex justify-center items-center transition duration-500 ${
                visibleBox >= 1 ? "opacity-100 scale-100" : "opacity-0 scale-75"
              }`}
            >
              {/* Middle Box */}
              <div
                className={`w-full max-w-[220px] min-h-[220px] p-2 border-[7px] border-brd/10 bg-[--box2] flex justify-center items-center transition duration-500 ${
                  visibleBox >= 2
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-75"
                }`}
              >
                {/* Inner Box */}
                <div
                  className={`w-full max-w-[120px] min-h-[120px] border-[7px] border-brd/15 flex justify-center items-center transition duration-500 ${
                    visibleBox >= 3
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-75"
                  }`}
                >
                  <Image
                    src={one}
                    alt="Nested Box Image"
                    fill
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamFriendly;
