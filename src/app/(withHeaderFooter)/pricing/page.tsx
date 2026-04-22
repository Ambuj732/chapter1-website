"use client";
import InquiryModal from "@/component/InquiryModal";
import PageTitle from "@/component/PageTitle";
import lightCirclePrise from "@/img/circlePrise.svg";
import cupIcon from "@/img/icons/cupIcon.png";
import CampaignIcon from "@/img/icons/pricingCampaignIcon.svg";
import pricingGoalIcon from "@/img/icons/pricingGoalIcon.svg";
import pricingReportIcon from "@/img/icons/pricingReportIcon.svg";
import settingIcon from "@/img/icons/pricingSettingIcon.png";
import { useRouter } from "next/navigation";
import { useState } from "react";
import PlanBox from "./PlanBox";

import { PlanDetails } from "@/static_data/PlanDetails";
import Image from "next/image";
const Page = () => {
  const router = useRouter();
  const [modal, setModal] = useState(false);
  const [showMore, setShowMore] = useState(false);
  return (
    <>
      {modal && <InquiryModal inquiryMdl={modal} setInquiryMdl={setModal} />}
      <PageTitle titleName="Pricing" />
      <div className="w-full mb-5">
        <div className="container max-w-screen-xl py-3 md:py-5 relative px-4 mx-auto overflow-x-hidden">
          <div className="w-full mb-5">
            <div className="text-[--color] text-font25 leading-[35px] md:text-[45px] md:leading-[55px] font-extrabold capitalize mb-3 text-center">
              Simple & Transparent{" "}
              <span className="text-[--green]">Pricing</span>
            </div>
            <p className="text-font16 font-normal text-darkText text-center">
              We believe we should be accessible to all business, no matter the
              size.
            </p>
          </div>
          <div className="w-full">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-3">
              {PlanDetails?.map((item, index) => {
                return (
                  <PlanBox
                    key={index}
                    title={item.title}
                    id={item.id}
                    plan={item.plan}
                    price={item.price}
                    deletePrice={item.deletePrice}
                    handleOpen={() => setModal(!modal)}
                    showMore={showMore}
                    period={item.period}
                  />
                );
              })}
            </div>
            {/** Global View More */}
            <div
              className="button text-center cursor-pointer mb-2"
              onClick={() => setShowMore(!showMore)}
            >
              {showMore ? "View Less" : "View More"}
            </div>
          </div>
          {/* <div className="w-full pt-3">
            <CustomPlan />
          </div> */}
        </div>
      </div>
      <div className="w-full pt-6 bg-tableHover">
        <div className="container max-w-screen-xl py-3 lg:pt-2 lg:pb-10 relative px-4 mx-auto overflow-x-hidden">
          <div className="w-full mb-8 lg:mb-0">
            <div className="text-[--color] text-font25 leading-[35px] md:text-[45px] md:leading-[55px] font-extrabold capitalize mb-3 text-center">
              Simple & Transparent{" "}
              <span className="text-[--green]">Pricing</span>
            </div>
            <p className="text-font16 font-normal text-darkText text-center">
              We believe we should be accessible to all business, no matter the
              size.
            </p>
          </div>

          {/* Medium and Large Device Code*/}
          <div className="hidden lg:block">
            <div className="w-full text-center relative mx-auto mt-8 lg:mt-36">
              <div className="w-full  block lg:flex items-center justify-between relative ">
                <div className="lg:w-full flex md:w-[60%] items-center lg:block gap-x-3  lg:-mt-[184px] mb-8 lg:mb-0 group">
                  <div className="w-full xl:order-1 order-2 lg:mb-10">
                    <h6 className="text-green text-font18 font-semibold capitalize mb-1 text-start lg:text-center">
                      Choose your plan
                    </h6>
                    <p className="text-start lg:text-center text-font13 font-normal leading-[21px] text-[--color]">
                      Select a package that fits your goals and budget — and
                      start getting results.
                    </p>
                  </div>
                  <div className="lg:flex items-center justify-center relative">
                    <div className="w-[8px] h-[8px] bg-[--green] rounded-full absolute z-10 -top-[10%] hidden lg:block"></div>
                    <div className="absolute h-[55px] w-[2px] bg-[--green] z-10 -top-[10%] hidden lg:block"></div>
                    <div className="relative">
                      <Image
                        src={lightCirclePrise}
                        width={0}
                        height={0}
                        alt=""
                        className="max-w-[160px] w-full"
                      />
                      <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 ">
                        <Image
                          src={cupIcon}
                          width={0}
                          height={0}
                          alt=""
                          className="max-w-[40px] md:max-w-[50px] w-full zoom-in-zoom-out-animation"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:w-full flex md:w-[60%] items-center lg:block gap-x-3 mb-8 lg:mb-0 group">
                  <div className="lg:flex items-center justify-center relative mt-0 lg:mt-[30px]">
                    <div className="w-[8px] h-[8px] bg-[--green] rounded-full absolute z-10 -bottom-[10%] hidden lg:block"></div>
                    <div className="absolute h-[55px] w-[2px] bg-[--green] z-10 -bottom-[10%] hidden lg:block"></div>
                    <div className="relative">
                      <Image
                        src={lightCirclePrise}
                        width={0}
                        height={0}
                        alt=""
                        className="max-w-[160px] w-full"
                      />
                      <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 ">
                        <Image
                          src={pricingGoalIcon}
                          width={0}
                          height={0}
                          alt=""
                          className="max-w-[40px] md:max-w-[50px] w-full zoom-in-zoom-out-animation"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="w-full mt-0 lg:mt-[30px]">
                    <h6 className="text-[--green] text-font18 font-semibold text-start capitalize mb-1 lg:text-center">
                      Share Your Goal
                    </h6>
                    <p className="lg:text-center text-font13 font-normal text-start leading-[21px] text-[--color]">
                      More leads? More sales? More reach? We’ll plan the
                      campaign accordingly.
                    </p>
                  </div>
                </div>
                <div className="lg:w-full flex md:w-[60%] items-center lg:block gap-x-3 lg:-mt-[184px] mb-8 lg:mb-0 group">
                  <div className="w-full xl:order-1 order-2 lg:mb-10">
                    <h6 className="text-green text-font18 font-semibold capitalize mb-1 text-start lg:text-center">
                      Campaign Setup
                    </h6>
                    <p className="text-start lg:text-center text-font13 font-normal leading-[21px] text-[--color] lg:mb-5">
                      We create targeted ads with the right audience, design,
                      strategy to get results.
                    </p>
                  </div>
                  <div className="lg:flex items-center justify-center relative">
                    <div className="w-[8px] h-[8px] bg-[--green] rounded-full absolute z-10 -top-[10%] hidden lg:block"></div>
                    <div className="absolute h-[55px] w-[2px] bg-[--green] z-10 -top-[10%] hidden lg:block"></div>
                    <div className="relative">
                      <Image
                        src={lightCirclePrise}
                        width={0}
                        height={0}
                        alt=""
                        className="max-w-[160px] w-full"
                      />
                      <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 ">
                        <Image
                          src={settingIcon}
                          width={0}
                          height={0}
                          alt=""
                          className="max-w-[40px] md:max-w-[50px] w-full zoom-in-zoom-out-animation"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:w-full flex md:w-[60%] items-center lg:block gap-x-3 mb-8 lg:mb-0 group">
                  <div className="lg:flex items-center justify-center relative mt-0 lg:mt-[30px]">
                    <div className="w-[8px] h-[8px] bg-[--green] rounded-full absolute z-10 -bottom-[10%] hidden lg:block"></div>
                    <div className="absolute h-[55px] w-[2px] bg-[--green] z-10 -bottom-[10%] hidden lg:block"></div>
                    <div className="relative ">
                      <Image
                        src={lightCirclePrise}
                        width={0}
                        height={0}
                        alt=""
                        className="max-w-[160px] w-full"
                      />
                      <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 ">
                        <Image
                          src={CampaignIcon}
                          width={0}
                          height={0}
                          alt=""
                          className="max-w-[40px] md:max-w-[50px] w-full zoom-in-zoom-out-animation"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="w-full mt-0 lg:mt-[30px]">
                    <h6 className="text-[--green] text-font18 font-semibold text-start capitalize mb-1 lg:text-center">
                      Launch & Monitor
                    </h6>
                    <p className="lg:text-center text-font13 font-normal text-start leading-[21px] text-[--color]">
                      We run your ads and track performance to maximize results.
                    </p>
                  </div>
                </div>
                <div className="lg:w-full flex md:w-[60%] items-center lg:block gap-x-3 lg:-mt-[184px] mb-8 lg:mb-0 group">
                  <div className="w-full xl:order-1 order-2 lg:mb-10">
                    <h6 className="text-green text-font18 font-semibold capitalize mb-1 text-start lg:text-center">
                      Monthly Report
                    </h6>
                    <p className="text-start lg:text-center text-font13 font-normal leading-[21px] text-[--color] lg:mb-5">
                      Clear insights showing how your ads perform and where
                      you’re growing.
                    </p>
                  </div>
                  <div className="lg:flex items-center justify-center relative">
                    <div className="w-[8px] h-[8px] bg-[--green] rounded-full absolute z-10 -top-[10%] hidden lg:block"></div>
                    <div className="absolute h-[55px] w-[2px] bg-[--green] z-10 -top-[10%] hidden lg:block"></div>
                    <div className="relative">
                      <Image
                        src={lightCirclePrise}
                        width={0}
                        height={0}
                        alt=""
                        className="max-w-[160px] w-full"
                      />
                      <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 ">
                        <Image
                          src={pricingReportIcon}
                          width={0}
                          height={0}
                          alt=""
                          className="max-w-[40px] md:max-w-[50px] w-full zoom-in-zoom-out-animation"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* tablet and mobile device Device Code */}
          <div className="block lg:hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-3">
              <div className="w-full flex  items-center gap-x-3 mb-8 group">
                <div className="w-full xl:order-1 order-2">
                  <h6 className="text-green text-font18 font-semibold capitalize mb-1 text-start lg:text-center">
                    Choose your plan
                  </h6>
                  <p className="text-start lg:text-center text-font13 font-normal leading-[21px] text-[--color]">
                    Select a package that fits your goals and budget — and start
                    getting results.
                  </p>
                </div>
                <div className="lg:flex items-center justify-center relative">
                  <div className="w-[8px] h-[8px] bg-[--green] rounded-full absolute z-10 -top-[10%] hidden lg:block"></div>
                  <div className="absolute h-[55px] w-[2px] bg-[--green] z-10 -top-[10%] hidden lg:block"></div>
                  <div className="relative">
                    <Image
                      src={lightCirclePrise}
                      width={0}
                      height={0}
                      alt=""
                      className="max-w-[160px] w-full"
                    />
                    <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 ">
                      <Image
                        src={cupIcon}
                        width={0}
                        height={0}
                        alt=""
                        className="max-w-[40px] w-full zoom-in-zoom-out-animation"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full flex  items-center gap-x-3 mb-8 group">
                <div className="w-full xl:order-1 order-2">
                  <h6 className="text-green text-font18 font-semibold capitalize mb-1 text-start lg:text-center">
                    Share Your Goal
                  </h6>
                  <p className="text-start lg:text-center text-font13 font-normal leading-[21px] text-[--color]">
                    More leads? More sales? More reach? We’ll plan the campaign
                    accordingly.
                  </p>
                </div>
                <div className="lg:flex items-center justify-center relative">
                  <div className="w-[8px] h-[8px] bg-[--green] rounded-full absolute z-10 -top-[10%] hidden lg:block"></div>
                  <div className="absolute h-[55px] w-[2px] bg-[--green] z-10 -top-[10%] hidden lg:block"></div>
                  <div className="relative">
                    <Image
                      src={lightCirclePrise}
                      width={0}
                      height={0}
                      alt=""
                      className="max-w-[160px] w-full"
                    />
                    <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 ">
                      <Image
                        src={pricingGoalIcon}
                        width={0}
                        height={0}
                        alt=""
                        className="max-w-[40px] w-full zoom-in-zoom-out-animation"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full flex  items-center gap-x-3 mb-8 group">
                <div className="w-full xl:order-1 order-2">
                  <h6 className="text-green text-font18 font-semibold capitalize mb-1 text-start lg:text-center">
                    Campaign Setup
                  </h6>
                  <p className="text-start lg:text-center text-font13 font-normal leading-[21px] text-[--color]">
                    We create targeted ads with the right audience, design,
                    strategy to get results.
                  </p>
                </div>
                <div className="lg:flex items-center justify-center relative">
                  <div className="w-[8px] h-[8px] bg-[--green] rounded-full absolute z-10 -top-[10%] hidden lg:block"></div>
                  <div className="absolute h-[55px] w-[2px] bg-[--green] z-10 -top-[10%] hidden lg:block"></div>
                  <div className="relative">
                    <Image
                      src={lightCirclePrise}
                      width={0}
                      height={0}
                      alt=""
                      className="max-w-[160px] w-full"
                    />
                    <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 ">
                      <Image
                        src={settingIcon}
                        width={0}
                        height={0}
                        alt=""
                        className="max-w-[40px] w-full zoom-in-zoom-out-animation"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full flex  items-center gap-x-3 mb-8 group">
                <div className="w-full xl:order-1 order-2">
                  <h6 className="text-green text-font18 font-semibold capitalize mb-1 text-start lg:text-center">
                    Launch & Monitor
                  </h6>
                  <p className="text-start lg:text-center text-font13 font-normal leading-[21px] text-[--color]">
                    We run your ads and track performance to maximize results.
                  </p>
                </div>
                <div className="lg:flex items-center justify-center relative">
                  <div className="w-[8px] h-[8px] bg-[--green] rounded-full absolute z-10 -top-[10%] hidden lg:block"></div>
                  <div className="absolute h-[55px] w-[2px] bg-[--green] z-10 -top-[10%] hidden lg:block"></div>
                  <div className="relative">
                    <Image
                      src={lightCirclePrise}
                      width={0}
                      height={0}
                      alt=""
                      className="max-w-[160px] w-full"
                    />
                    <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 ">
                      <Image
                        src={CampaignIcon}
                        width={0}
                        height={0}
                        alt=""
                        className="max-w-[40px] w-full zoom-in-zoom-out-animation"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full flex  items-center gap-x-3 mb-3 group">
                <div className="w-full xl:order-1 order-2">
                  <h6 className="text-green text-font18 font-semibold capitalize mb-1 text-start lg:text-center">
                    Monthly Report
                  </h6>
                  <p className="text-start lg:text-center text-font13 font-normal leading-[21px] text-[--color]">
                    Clear insights showing how your ads perform and where you’re
                    growing.
                  </p>
                </div>
                <div className="lg:flex items-center justify-center relative">
                  <div className="w-[8px] h-[8px] bg-[--green] rounded-full absolute z-10 -top-[10%] hidden lg:block"></div>
                  <div className="absolute h-[55px] w-[2px] bg-[--green] z-10 -top-[10%] hidden lg:block"></div>
                  <div className="relative">
                    <Image
                      src={lightCirclePrise}
                      width={0}
                      height={0}
                      alt=""
                      className="max-w-[160px] w-full"
                    />
                    <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 ">
                      <Image
                        src={pricingReportIcon}
                        width={0}
                        height={0}
                        alt=""
                        className="max-w-[40px] w-full zoom-in-zoom-out-animation"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center w-full mt-5 gap-x-2">
            <button
              type="button"
              className="button !font-normal "
              onClick={() => router.push("/contact")}
            >
              get demo now
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
