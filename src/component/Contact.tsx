"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import dotted from "@/img/sixDot.png";
import phone from "@/img/phone.png";
import mail from "@/img/mail.png";
import map from "@/img/map.png";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import InputType from "./inputfield/InputType";
import InputSelect from "./inputfield/InputSelect";

import { createEnquiry } from "@/ApiServices/ContactService";
import { ButtonLoader } from "./ButtonLoader";

const contactSchema = Yup.object().shape({
  name: Yup.string().trim().required("Please Enter Name"),
  companyName: Yup.string().trim().required("Please Enter Company name"),
  businessType: Yup.string().trim().required("Please Select Business Type"),
  email: Yup.string()
    .trim()
    .email("Invalid Email")
    .required("Please Enter Email"),
  countryId: Yup.string().trim().required("Please Select Country Id"),
  phoneNumber: Yup.string()
    .trim()
    .matches(/^[6789]\d{9}$/, "Invalid Indian Mobile Number")
    .required("Please Enter Phone"),
  reason: Yup.string().trim().required("Please Enter reason"),
});
function Contact() {
  const initialValues = {
    name: "",
    companyName: "",
    businessType: "",
    email: "",
    countryId: "+91",
    phoneNumber: "",
    reason: "",
  };

  const options = [
    { value: "Private Limited Company", label: "Private Limited Company" },
    { value: "Public  Limited Company", label: "Public Limited Company" },
    { value: "Partnership ", label: "Partnership" },
    { value: "LLP Registration", label: "LLP Registration" },
    { value: "One Person Company", label: "One Person Company" },
    { value: "Sole Proprietorship", label: "Sole Proprietorship" },
    { value: "Section 8 Company", label: "Section 8 Company" },
    { value: "Other", label: "Other" },
  ];
  const country = [{ value: "+91", label: "+91" }];

  const [isSuccess, setSuccess] = useState(false);

  const [errorMessage, setErrorMessage] = useState({
    status: false,
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isSuccess) {
      setTimeout(() => setSuccess(false), 5000);
    }
  }, [isSuccess]);
  return (
    <div className="bg-[--back] w-full py-3">
      <div className="container max-w-screen-xl py-5 relative px-4 mx-auto overflow-x-hidden">
        <div className="block md:flex w-full justify-between gap-x-8 items-center relative">
          <div className="w-full relative">
            <p className="text-font18 font-semibold text-[--white] uppercase mb-2">
              Contact Us
            </p>
            <div className="text-font22 leading-[32px] md:text-font40 font-bold text-[--white] mb-3 md:leading-[50px] uppercase">
              We&apos;d love <br />
              to hear from you!
            </div>
            <p className="text-font14 font-normal text-[--white] mb-4 max-w-[450px] w-full">
              Whether you have a question, need support, or want to give
              feedback, please reach out to us using the form below.
            </p>
            <div className="w-full flex justify-start shrink-0 gap-x-3 items-center mb-4">
              <div className="flex h-full items-center">
                <Image
                  src={phone}
                  width={40}
                  height={40}
                  alt=""
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                />
              </div>

              <div className="">
                <p className="text-font14 font-normal text-[--white] mb-1">
                  Phone
                </p>
                <div className="text-font16 font-medium text-[--white] mb-2">
                  +91 85115 46115
                </div>
              </div>
            </div>
            <div className="w-full flex justify-start shrink-0 gap-x-3 mb-4 items-center">
              <div className="flex h-full items-center">
                <Image
                  src={mail}
                  width={40}
                  height={40}
                  alt=""
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                />
              </div>
              <div className="">
                <p className="text-font14 font-normal text-[--white] mb-1">
                  Email ID
                </p>
                <div className="text-font16 font-medium text-[--white] mb-2">
                  hello@chapter1.finance
                </div>
              </div>
            </div>
            <div className="w-full flex justify-start shrink-0 gap-x-3 mb-4 md:mb-0 items-center">
              <div className="flex h-full items-center">
                <Image
                  src={map}
                  width={40}
                  height={40}
                  alt=""
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                />
              </div>
              <div className="">
                <p className="text-font14 font-normal text-[--white] mb-1">
                  Address
                </p>
                <div className="text-font16 font-medium text-[--white] mb-2 max-w-[400px] w-full capitalize">
                  404, SNS Synergy, Surat - Dumas Rd, beside Land Rover
                  Showroom, Surat, Gujarat 395007
                </div>
              </div>
            </div>
          </div>

          <div className="relative bg-[--white]  justify-end rounded-lg max-w-full w-full p-4 lg:p-8 xl:max-w-[550px]">
            <Image
              src={dotted}
              width={0}
              height={0}
              alt=""
              className="max-w-[110px] w-full absolute -left-[128px] top-10 hidden xl:block"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
            <Formik
              initialValues={initialValues}
              validationSchema={contactSchema}
              onSubmit={async (values, { resetForm }) => {
                try {
                  setIsLoading(true);
                  const result = await createEnquiry(values);
                  if (result?.st) {
                    toast.success(result?.msg);
                    setErrorMessage({
                      status: true,
                      message:
                        "Your inquiry has been submitted successfully! We'll get back to you shortly.",
                    });
                  } else {
                    setErrorMessage({
                      status: false,
                      message: "Something went wrong. Please try again later.",
                    });
                  }
                  setSuccess(true);
                  setIsLoading(false);

                  resetForm();
                } catch (error) {
                  setErrorMessage({
                    status: false,
                    message: "Something went wrong. Please try again later.",
                  });
                  setSuccess(true);
                  setIsLoading(false);
                  resetForm();
                }
              }}
            >
              {({ errors, setFieldValue, resetForm, values }) => (
                <Form>
                  <div className="grid grid-cols-12 gap-x-4 relative">
                    <div className="w-full col-span-full">
                      <InputType
                        label="Full Name"
                        placeholder="enter your full name"
                        type="text"
                        name="name"
                        errors={errors.name}
                      />
                    </div>
                    <div className="w-full col-span-full md:col-span-6">
                      <InputType
                        label="Company Name"
                        placeholder="Enter Your Company Name"
                        type="text"
                        name="companyName"
                        errors={errors.companyName}
                      />
                    </div>
                    <div className="w-full col-span-full md:col-span-6">
                      <InputSelect
                        label="Type of business"
                        options={options}
                        defaultValue="businessType"
                        value={values.businessType}
                        handleChange={(e: any) => {
                          setFieldValue("businessType", e.value);
                        }}
                        errors={errors.businessType}
                      />
                    </div>
                    <div className="w-full col-span-full">
                      <InputType
                        label="email address"
                        placeholder="Enter Your Email Address"
                        type="email"
                        name="email"
                        errors={errors.email}
                      />
                    </div>
                    <div className="w-full col-span-full">
                      <div className=" grid grid-cols-12 gap-x-4 ">
                        <p className="text-font14 text-[--color] font-medium mb-1 capitalize col-span-full w-full">
                          Phone number
                        </p>
                        <div className="col-span-3 lg:col-span-2">
                          <InputType
                            label=""
                            type="string"
                            isDisabled
                            placeholder="+91"
                            name="countryId"
                          />
                        </div>
                        <div className="col-span-9 lg:col-span-10">
                          <InputType
                            label=""
                            placeholder="Enter Your Phone Number"
                            type="number"
                            name="phoneNumber"
                            errors={errors.phoneNumber}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="w-full mb-4 col-span-full">
                      <p className="text-font14 text-[--color] font-medium mb-1">
                        Reason for contact
                      </p>
                      <Field
                        as="textarea"
                        rows={4}
                        placeholder="Reason for contact"
                        name="reason"
                        className="border border-[--border] px-4 py-[9px] text-font14 text-[--color] font-normal bg-[--light-green] focus:outline-none rounded-sm w-full placeholder:text-[--placeholder] placeholder:capitalize"
                        onChange={(e: any) =>
                          setFieldValue("reason", e?.target?.value)
                        }
                      />

                      {errors?.reason && (
                        <p className="text-red-500 text-font12 font-normal capitalize mt-1">
                          {errors.reason}
                        </p>
                      )}
                    </div>

                    {isSuccess && (
                      <div
                        className={`mb-4 p-2 ${
                          errorMessage?.status
                            ? "bg-[--box]"
                            : "bg-red-900 text-white"
                        } col-span-full rounded-md animate-slideInOut`}
                      >
                        <p className="text-sm text-center">
                          {errorMessage.message}
                        </p>
                      </div>
                    )}

                    <div className="flex justify-around items-center w-full gap-x-5 col-span-full">
                      <button
                        type="button"
                        className="button w-full"
                        onClick={() => {
                          resetForm();
                        }}
                      >
                        Clear
                      </button>
                      <button
                        type="submit"
                        className="button w-full"
                        disabled={isLoading}
                      >
                        {isLoading ? <ButtonLoader /> : "Submit"}
                      </button>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
