"use client";
import { Field, Form, Formik } from "formik";
import Image from "next/image";
import Link from "next/link";
import * as Yup from "yup";
import fb from "../img/facebook.png";
import instagram from "../img/instagram.png";
import logo from "../img/logo.svg";

function Footer() {
  const initialValues = {
    email: "",
  };
  const contactSchema = Yup.object().shape({
    email: Yup.string().required("please Enter Email"),
  });
  return (
    <div className="bg-[--white] py-3 pb-0 w-full">
      <div className="container max-w-screen-xl py-5 px-4 md:px-6 mx-auto overflow-x-hidden">
        <div className="w-full block md:flex justify-between md:space-x-6">
          <div className="w-full md:w-1/2 lg:max-w-[500px] relative mb-5">
            <Image
              src={logo}
              width={250}
              height={60}
              alt="logo"
              className="max-w-[250px] w-full"
              decoding="sync"
              loading="eager"
              fetchPriority="high"
            />
            <p className="text-[--color] text-font15 font-normal leading-[24px] text-justify mt-5">
              CHAPTER.1 was founded to revolutionize how businesses in India
              manage their finances. With expert-crafted, user-friendly, and
              scalable solutions, we empower startups and enterprises alike to
              overcome challenges and achieve their goals seamlessly.
            </p>
          </div>
          <div className="w-full md:w-1/2 lg:max-w-[400px] relative">
            <div className="text-font18 md:text-font30 text-[--green] font-extrabold leading-[28px] md:leading-[40px] mb-2 uppercase text-start md:text-right">
              Subscribe Our
              <br /> Latest Newsletter
            </div>

            <Formik
              initialValues={initialValues}
              validationSchema={contactSchema}
              onSubmit={() => {}}
            >
              {({ errors, touched, isSubmitting }) => (
                <Form>
                  <div className="w-full flex justify-start md:justify-end items-center mt-5">
                    <div className="w-full">
                      <Field
                        type="email"
                        placeholder="Email"
                        name="email"
                        className="border border-[--border] px-3 py-2 text-font14 text-[--color] font-normal bg-[--light-green] focus:outline-none rounded-sm w-full placeholder:text-[--color]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="button"
                      aria-label="Subscribe"
                    >
                      Subscribe
                    </button>
                  </div>
                  {errors && touched && (
                    <p className="text-font12 font-normal capitalize mt-1 text-red">
                      {errors.email}
                    </p>
                  )}
                </Form>
              )}
            </Formik>
            <div className="w-full mt-5">
              <ul className="flex items-center justify-end m-0 p-0 list-none">
                <li className=" mr-2 pr-2 border-e border-[--color] ">
                  <Link
                    href={"/privacy_policy"}
                    className="text-font16 text-[--color] font-normal hover:text-[--green]"
                  >
                    Privacy
                  </Link>
                </li>
                <li className=" mr-2 pr-2 border-e border-[--color] ">
                  <Link
                    href={"/terms_condition"}
                    className="text-font16 text-[--color] font-normal hover:text-[--green]"
                  >
                    Terms & Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    href={"/refund_policy"}
                    className="text-font16 text-[--color] font-normal hover:text-[--green]"
                  >
                    Refund Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-[--border] w-full py-4">
        <div className="container max-w-screen-xl px-4 mx-auto overflow-x-hidden ">
          <div className="w-full block md:flex justify-between items-center">
            <div className="w-full">
              <p className="text-[--color] text-font14 font-normal leading-[24px] text-center md:text-start">
                ©2025 TREASURE LOG PVT. LTD. All Rights Reserved. CHAPTER.1® is
                a registered trademark of TREASURE LOG PVT. LTD.
              </p>
            </div>
            <div className=" flex justify-center md:justify-end mt-2 md:mt-0 ">
              <ul className="flex items-center gap-x-4 list-none m-0 p-0">
                <li>
                  <a
                    href="https://www.facebook.com/people/Chapter1/61568254454807/"
                    target="_blank"
                    aria-label="Visit our Facebook page"
                  >
                    <Image
                      src={fb}
                      width={38}
                      height={38}
                      alt="Facebook Icon"
                      className="w-[38px] h-[38px]"
                      decoding="sync"
                      loading="eager"
                      fetchPriority="high"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/chapter1.finance/"
                    target="_blank"
                    aria-label="Visit our Instagram page"
                  >
                    <Image
                      src={instagram}
                      width={38}
                      height={38}
                      alt="instagram"
                      className="w-[38px] h-[38px]"
                      decoding="sync"
                      loading="eager"
                      fetchPriority="high"
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
