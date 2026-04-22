import { Field, Form, Formik } from "formik";
import InputSelect from "./inputfield/InputSelect";
import InputType from "./inputfield/InputType";
import Image from "next/image";
import inquiryImg from "@/img/inquiryImg.svg";
import { useEffect, useState } from "react";
import * as Yup from "yup";
import { createEnquiry } from "@/ApiServices/ContactService";

const InquirySchema = Yup.object().shape({
  name: Yup.string().trim().required("Please Enter Name"),
  companyName: Yup.string().trim().required("Please Enter Company name"),
  businessType: Yup.string().trim().required("Please Select Company Type"),
  email: Yup.string()
    .trim()
    .email("Invalid Email")
    .required("Please Enter Email"),
  countryId: Yup.string().trim().required("Please Select Country Id"),
  phoneNumber: Yup.string()
    .trim()
    .matches(/^[6789]\d{9}$/, "Invalid Indian Mobile Number")
    .required("Please Enter Phone"),
  reason: Yup.string().trim().required("Please Enter Description"),
});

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
const InquiryModal = ({
  inquiryMdl,
  setInquiryMdl,
}: {
  inquiryMdl: boolean;
  setInquiryMdl: any;
}) => {
  const initialValues = {
    name: "",
    companyName: "",
    businessType: "",
    email: "",
    countryId: "+91",
    phoneNumber: "",
    reason: "",
  };
  const [isSuccess, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState({
    status: false,
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    if (inquiryMdl) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  }, [inquiryMdl]);
  return (
    <>
      {inquiryMdl && (
        <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[1072] justify-center items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700 ">
          <div className="relative p-2 w-full max-w-[600px] lg:max-w-[800px] max-h-full">
            <div className="h-full w-full rounded-md overflow-hidden  bg-white">
              <Formik
                initialValues={initialValues}
                validationSchema={InquirySchema}
                onSubmit={async (values, { resetForm }) => {
                  try {
                    setIsLoading(true);
                    const result = await createEnquiry(values);
                    if (result?.st) {
                      setErrorMessage({
                        status: true,
                        message:
                          "Your inquiry has been submitted successfully! We'll get back to you shortly.",
                      });
                    } else {
                      setErrorMessage({
                        status: false,
                        message:
                          "Something went wrong. Please try again later.",
                      });
                    }
                    setSuccess(true);
                    setIsLoading(false);
                    resetForm();
                  } catch (error) {
                    setSuccess(true);
                    setIsLoading(false);
                    setErrorMessage({
                      status: false,
                      message: "Something went wrong. Please try again later.",
                    });
                    resetForm();
                  }
                }}
              >
                {({ errors, setFieldValue, values }) => (
                  <Form>
                    <div className="w-full">
                      <div className="grid grid-cols-12 gap-x-1">
                        <div className="col-span-full lg:col-span-4">
                          <div className="w-full bg-tableHover h-full items-center p-3 hidden lg:flex border-e border-Border">
                            <Image
                              src={inquiryImg}
                              width={0}
                              height={0}
                              alt=""
                              className=" w-full  object-cover"
                            />
                          </div>
                        </div>
                        <div className="col-span-full lg:col-span-8">
                          <div className="p-4 w-full">
                            <h1 className="text-font25 font-semibold text-darkText capitalize">
                              Let’s Get Started
                            </h1>
                            <p className="text-font14 font-medium text-green">
                              Tell us a little about yourself so we can reach
                              you.
                            </p>
                            <div className="grid grid-cols-12 gap-x-3 mt-4">
                              <div className="col-span-full">
                                <InputType
                                  label="Full Name"
                                  placeholder="enter your full name"
                                  type="text"
                                  name="name"
                                  errors={errors.name}
                                />
                              </div>
                              <div className="col-span-full md:col-span-6">
                                <InputType
                                  label="Company Name"
                                  placeholder="Enter Your Company Name"
                                  type="text"
                                  name="companyName"
                                  errors={errors.companyName}
                                />
                              </div>
                              <div className="col-span-full md:col-span-6">
                                <InputSelect
                                  label="Company Type"
                                  options={options}
                                  value={values.businessType}
                                  defaultValue="businessType"
                                  handleChange={(e: any) => {
                                    setFieldValue("businessType", e.value);
                                  }}
                                  errors={errors.businessType}
                                />
                              </div>
                              <div className="col-span-full md:col-span-6">
                                <div className="w-full">
                                  <div className=" grid grid-cols-12 gap-x-2">
                                    <p className="text-font14 text-[--color] font-medium capitalize col-span-full w-full">
                                      Phone number
                                    </p>
                                    <div className="col-span-3 lg:col-span-3">
                                      <InputType
                                        label=""
                                        type="string"
                                        isDisabled
                                        placeholder="+91"
                                        name="countryId"
                                      />
                                    </div>
                                    <div className="col-span-9 lg:col-span-9">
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
                              </div>
                              <div className="col-span-full md:col-span-6">
                                <InputType
                                  label="email address"
                                  placeholder="Enter Your Email Address"
                                  type="email"
                                  name="email"
                                  errors={errors.email}
                                />
                              </div>

                              <div className="col-span-full">
                                <div className="w-full mb-4">
                                  <p className="text-font14 text-[--color] font-medium mb-1">
                                    Tell Us More
                                  </p>
                                  <Field
                                    as="textarea"
                                    rows={4}
                                    placeholder="Describe your requirement in brief..."
                                    name="reason"
                                    className="border border-[--border] px-4 py-[9px] text-font14 text-[--color] font-normal bg-[--light-green] focus:outline-none rounded-sm w-full placeholder:text-[--placeholder] placeholder:capitalize"
                                    onChange={(e: any) =>
                                      setFieldValue("reason", e?.target?.value)
                                    }
                                  />

                                  {errors && (
                                    <p className="text-red text-font12 font-normal capitalize">
                                      {errors.reason}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="flex justify-around items-center w-full gap-x-3 col-span-full">
                                <button
                                  type="button"
                                  className="button w-full"
                                  onClick={() => {
                                    setInquiryMdl(!inquiryMdl);
                                  }}
                                >
                                  Cancel
                                </button>
                                <button type="submit" className="button w-full">
                                  Submit
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default InquiryModal;
