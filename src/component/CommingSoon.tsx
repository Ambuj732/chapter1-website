import Image from "next/image";
import React from "react";
import commingsoon from "@/img/commingsoon.svg";
import Link from "next/link";

function CommingSoon() {
  return (
    <div className="bg-[--white] w-full pb-5 p-4 md:py-10 mt-[70px]" id="Home">
      <div className="container max-w-[1800px] py-0 md:py-5 relative px-0 md:px-4 mx-auto overflow-x-hidden">
        <div className="w-full mb-7 mx-auto flex justify-center">
          <Image
            src={commingsoon}
            width={0}
            height={0}
            alt=""
            className="w-full"
          />
        </div>
        <div className="w-full mb-5 text-center max-w-[800px] mx-auto flex justify-center">
          <div className="w-full">
            <h1 className="text-font22 leading-[32px] md:text-font30 md:leading-[40px] font-extrabold text-[--color] uppercase mb-7">
              Big support for all startups is coming soon. Are you ready to
              grow?
            </h1>
            <Link href="#Contact" className="button !px-5 !py-3">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CommingSoon;
