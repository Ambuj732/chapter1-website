import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useRef } from "react";
import { IoClose } from "react-icons/io5";

function Sidebar({ setClose, close }: { setClose: any; close: any }) {
  const outsidesidebar = useRef(null);

  const ref = useRef(null);
  const pathname = usePathname();
  return (
    <>
      {close && (
        <div
          className="bg-[--light-green] px-3 py-3 w-full max-w-[230px] fixed h-full top-0  overflow-y-scroll z-10 "
          ref={outsidesidebar}
        >
          <button
            type="button"
            className="w-[30px] h-[30px] flex justify-center items-center p-1 bg-[--color]"
            onClick={() => {
              setClose(!close);
            }}
          >
            <IoClose className="text-[--white] text-font18 font-normal" />
          </button>
          <div className="relative pt-5">
            <ul>
              <li className="block mb-4">
                <Link
                  href="/"
                  className={`text-font14 text-[--color] font-medium uppercase hover:text-[--green] transition-all duration-300 ${
                    pathname === "/" ? "text-[--green]" : "text-[--color]"
                  }`}
                >
                  Home
                </Link>
              </li>
              <li className="block mb-4">
                <Link
                  href="/feature"
                  className={`text-font14 text-[--color] font-medium uppercase hover:text-[--green] transition-all duration-300 ${
                    pathname === "/feature"
                      ? "text-[--green]"
                      : "text-[--color]"
                  }`}
                >
                  Features
                </Link>
              </li>
              <li className="block mb-4">
                <Link
                  href="/blog"
                  className={`text-font14 text-[--color] font-medium uppercase hover:text-[--green] transition-all duration-300 ${
                    pathname === "/blog" ? "text-[--green]" : "text-[--color]"
                  }`}
                >
                  blog
                </Link>
              </li>
              <li className="block mb-4">
                <Link
                  href="/about"
                  className={`text-font14 text-[--color] font-medium uppercase hover:text-[--green] transition-all duration-300 ${
                    pathname === "/about" ? "text-[--green]" : "text-[--color]"
                  }`}
                >
                  About Us
                </Link>
              </li>
              <li className="block mb-4">
                <Link
                  href="/pricing"
                  className={`text-font14 text-[--color] font-medium uppercase hover:text-[--green] transition-all duration-300 ${
                    pathname === "/pricing" ? "text-[--green]" : "text-[--color]"
                  }`}
                >
                  Pricing
                </Link>
              </li>
              <li className="block mb-4">
                <Link href="/contact" className="button">
                  Contact Us
                </Link>
              </li>
              <li className="block">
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
        </div>
      )}
    </>
  );
}

export default Sidebar;
