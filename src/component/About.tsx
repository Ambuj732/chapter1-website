"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import about from "@/img/about/dashboard.jpg";
import about1 from "@/img/about/purchase-order.jpg";
import about2 from "@/img/about/company.jpg";
import about3 from "@/img/about/ledger.jpg";
import about4 from "@/img/about/profile.jpg";
import about5 from "@/img/about/sales-order.jpg";
import about6 from "@/img/about/voucher.jpg";
import about7 from "@/img/about/reporting.jpg";
import about8 from "@/img/about/receipt.jpg";
import about9 from "@/img/about/payment.jpg";
import Link from "next/link";
import { Options2 } from "@/slider";

const OwlCarousel = dynamic(() => import("react-owl-carousel"), {
  ssr: false,
});

function About() {
  useEffect(() => {
    const prevButton = document.querySelector(".owl-prev");
    const nextButton = document.querySelector(".owl-next");

    if (prevButton) {
      prevButton.removeAttribute("role");
      prevButton.setAttribute("aria-label", "Previous Slide");
    }

    if (nextButton) {
      nextButton.removeAttribute("role");
      nextButton.setAttribute("aria-label", "Next Slide");
    }
  }, []);

  return (
    <div className="bg-[--light-green] w-full pb-0 p-4 md:pt-7 border-t-[3px] border-[--color] -mt-[5px] relative ">
      <div className="container max-w-screen-2xl py-5 relative px-0 md:px-4 mx-auto overflow-x-hidden">
        <div className="text-center w-full max-w-[950px] mx-auto">
          <h3 className="text-font22 leading-[32px] md:text-font30 md:leading-[40px] font-extrabold text-[--color] uppercase mb-2">
            Transform Your Business with Chapter.1
          </h3>
          <p className="text-font15 font-normal text-[--color] leading-[25px] mb-2">
            CHAPTER.1 is designed to work for businesses of all sizes, providing
            innovative tools to streamline financial management, enhance team
            collaboration, and speed up growth. Businesses can efficiently
            utilize CHAPTER.1 to make their operations simple and easily reach
            their goals.
          </p>
        </div>
        <div className="abt ">
          <div className="w-full mb-0 lg:mb-20">
            <OwlCarousel
              className="owl-theme p-4 pb-5 md:p-0"
              {...Options2}
              navText={[
                `<span class="custom-prev-icon" aria-hidden="true">
                  <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7.1543 13.2658L0.790661 6.90221L7.1543 0.538574" fill="#43916F"/>
                  </svg>
                </span>`,
                `<span class="custom-next-icon" aria-hidden="true">
                  <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.845704 13.2658L7.20934 6.90221L0.845703 0.538574" fill="#43916F"/>
                  </svg>
                </span>`,
              ]}
            >
              {[
                about,
                about2,
                about3,
                about4,
                about5,
                about1,
                about6,
                about7,
                about8,
                about9,
              ].map((src, index) => (
                <div className="item pt-0 pb-0 lg:pt-20 lg:pb-24" key={index}>
                  <div className="rounded-lg border-2 border-[--dark-green] relative bg-[--white] overflow-hidden shadow-lg mb-5">
                    <Image
                      src={src}
                      width={0}
                      height={0}
                      alt=""
                      className="rounded-lg"
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                    />
                  </div>
                  <div className="flex justify-between items-center w-full mb-5">
                    <div className="block w-full gap-x-2 asdf">
                      <div>
                        <div className="text-[--color] !text-font10 uppercase mb-1 font-bold">
                          {
                            [
                              "Dashboard",
                              "Select Company",
                              "Ledger",
                              "Company Profile",
                              "Sales Order",
                              "Purchase  Order",
                              "Journal Voucher",
                              "Reporting",
                              "Receipt",
                              "Payment",
                            ][index]
                          }
                        </div>
                        <p className="text-[--color] text-font12 lg:text-[10px] leading-[15px] font-normal mb-3 lg:mb-0 max-w-[300px] w-full">
                          {
                            [
                              "Get a quick overview of your business with the Dashboard, featuring real-time metrics, transaction..",
                              "Quickly access and manage multiple business entities with the Select Company feature. Choose your company from the dashboard to...",
                              "Get a detailed view of your company's financial records with the Ledger. Track real-time transactions, monitor income...",
                              "Get a complete snapshot of your business with the Company Profile section. View essential details such as company...",
                              "Manage and track your sales effortlessly with the Sales Order section. View real-time order details, monitor order statues...",
                              "Simplify your procurement process with the Purchase Order section. Track purchase requests, monitor supplier transactions...",
                              "Easily manage and track financial transactions with the Journal Voucher section. Record and categorize all journal entries...",
                              "Gain valuable insights into your business performance with the Reporting section. Generate real-time reports on sales, expenses...",
                              "Keep track of all incoming payments with the Receipt section. View, manage, and record receipts from transactions in real-time...",
                              "Easily track and manage all outgoing payments with the Payment section. Monitor transaction statues, view payment histories...",
                            ][index]
                          }
                        </p>
                      </div>

                      <Link
                        href={"/contact"}
                        className="bg-[--dark-green] border border-[--dark-green] text-[--white] !text-[8px] !font-normal uppercase px-2 py-[6px] rounded-sm transition-all duration-300 hover:bg-[--green] hover:border-[--green]"
                      >
                        Get a demo now
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </OwlCarousel>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
