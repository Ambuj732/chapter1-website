"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { usePathname } from "next/navigation";

import logo from "../img/logo.svg";
import { HiOutlineBars3 } from "react-icons/hi2";
import Sidebar from "./Sidebar";

function Navbar() {
  const [close, setClose] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <div
        className={`bg-[--light-green] px-6 py-3 w-full flex justify-between items-center fixed top-0 border-b border-[--border] z-50 shadow-sm transition-transform duration-300`}
      >
        <div className="relative">
          <Link href="/" aria-label="Visit our website">
            <Image
              src={logo}
              width={170}
              height={50}
              alt="Company logo"
              loading="eager"
              className="w-full max-w-[170px] h-auto"
            />
          </Link>
        </div>
        <div className="lg:flex justify-end items-center hidden">
          <ul className="space-x-6">
            <li className="inline-block">
              <Link
                href="/"
                className={`text-font14 text-[--color] font-medium uppercase hover:text-[--green] transition-all duration-300 ${
                  pathname === "/" ? "text-[--green]" : "text-[--color]"
                }`}
              >
                home
              </Link>
            </li>
            <li className="inline-block">
              <Link
                href="/feature"
                className={`text-font14 text-[--color] font-medium uppercase hover:text-[--green] transition-all duration-300 ${
                  pathname === "/feature" ? "text-[--green]" : "text-[--color]"
                }`}
              >
                Features
              </Link>
            </li>
            <li className="inline-block">
              <Link
                href="/blog"
                className={`text-font14 text-[--color] font-medium uppercase hover:text-[--green] transition-all duration-300 ${
                  pathname === "/blog" ? "text-[--green]" : "text-[--color]"
                }`}
              >
                blog
              </Link>
            </li>
            <li className="inline-block">
              <Link
                href="/about"
                className={`text-font14 text-[--color] font-medium uppercase hover:text-[--green] transition-all duration-300 ${
                  pathname === "/about" ? "text-[--green]" : "text-[--color]"
                }`}
              >
                About Us
              </Link>
            </li>
            <li className="inline-block">
              <Link
                href="/pricing"
                className={`text-font14 text-[--color] font-medium uppercase hover:text-[--green] transition-all duration-300 ${
                  pathname === "/pricing" ? "text-[--green]" : "text-[--color]"
                }`}
              >
                Pricing
              </Link>
            </li>
            <li className="inline-block">
              <Link href="/contact" className="button">
                Contact Us
              </Link>
            </li>
            <li className="inline-block">
              <Link
                href="https://app.chapter1.finance/login"
                className="button"
                target="_blank"
              >
                Login
              </Link>
            </li>
          </ul>
        </div>
        {!close && (
          <button
            type="button"
            className="block lg:hidden"
            onClick={() => setClose(true)}
            aria-label="Open menu"
          >
            <HiOutlineBars3 className=" text-[--color] font-bold w-[24px] h-[24px]" />
          </button>
        )}
      </div>
      {close && (
        <div className="overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-start items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 lg:hidden">
          <div className="fixed top-0 bottom-0 right-0 z-50 lg:hidden bg-[--background] max-w-[230px] w-full border border-[--border] border-t-0 border-s-0 border-b-0 lg:border-e-0">
            <Sidebar setClose={setClose} close={close} />
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
