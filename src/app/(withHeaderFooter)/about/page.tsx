"use server";
import PageTitle from "@/component/PageTitle";
import nxt from "@/img/next.png";
import { array, mission, vision } from "@/lib";
import Image from "next/image";
import Link from "next/link";
import BoxValue from "./BoxValue";
import Community from "./Community";
import Mission from "./Mission";
import OurValues from "./OurValues";
import SmarterTools from "./SmarterTools";

export async function generateMetadata() {
  return {
    title: "About | CHAPTER.1 – Simplifying Startup Accounting in India",
    description:
      "Discover the story behind CHAPTER.1 — accounting software built to simplify finances for Indian startups and MSMEs. Built by founders, for founders.",
    openGraph: {
      title: "About | CHAPTER.1 – Simplifying Startup Accounting in India",
      description:
        "Discover the story behind CHAPTER.1 — accounting software built to simplify finances for Indian startups and MSMEs. Built by founders, for founders.",
      type: "website",
      siteName: "chapter1.finance",
      url: "https://chapter1.finance",
      images: [
        {
          url: "https://chapter1.finance/og.png",
        },
      ],
    },
  };
}

export default async function Page() {
  return (
    <>
      <PageTitle titleName="About us" />
      <div className="container max-w-screen-xl py-5 relative px-4 mx-auto overflow-x-hidden">
        <SmarterTools />
        <div className="grid md:grid-cols-2 gap-x-5 mt-8 mb-5">
          <Mission
            titleMain="Our Vision"
            missionTitle={vision[0].visionTitle}
            missionDescription={vision[0].visionDescription}
            round="mb-5"
          />
          <Mission
            titleMain="Our Mission"
            missionTitle={mission[0].missionTitle}
            missionDescription={mission[0].missionDescription}
            round="mb-5"
          />
        </div>

        <OurValues />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-4">
          {array.map((item, index) => (
            <div key={index}>
              <BoxValue
                titleName={item.titleName}
                description={item.description}
              />
            </div>
          ))}
        </div>
        <Community />
      </div>
      <div className="w-full bg-[--dark-green] mt-2">
        <div className="container max-w-screen-xl  relative px-4 mx-auto overflow-x-hidden">
          <div className="w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-x-4">
              <div className="w-full py-7">
                <p className="text-font18 font-normal leading-[28px] text-[--white] mb-8">
                  Got questions? We’ve got answers! Connect with CHAPTER.1 for
                  expert guidance and solutions that make your business shine.
                  Let’s transform your finances, one step at a time!
                </p>

                <Link
                  href={"/contact"}
                  className="bg-[--green] border border-[--green] uppercase px-6 py-2 rounded-sm text-[--white] font-normal text-font16 hover:border-[--white] hover:bg-transparent transition-all duration-200 ease-in"
                >
                  Reach Out Now!
                </Link>
              </div>
              <div className="w-full flex justify-end pt-8">
                <Image src={nxt} width={0} height={0} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
