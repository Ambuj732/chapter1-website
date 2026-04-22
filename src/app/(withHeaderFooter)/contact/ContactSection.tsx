"use client";
import { createEnquiry } from "@/ApiServices/ContactService";
import contact from "@/img/contact.png";
import dotted from "@/img/sixDot.png";
import { Form, Formik } from "formik";
import Image from "next/image";
import { useState } from "react";
import * as Yup from "yup";
import FormSection from "./FormSection";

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
const ContactSection = () => {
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

  return (
    <>
      <div className="w-full bg-[--light-green] relative px-4 pt-8">
        <div className="container max-w-screen-xl  lg:p-8 lg:pb-0  relative mx-auto">
          <div className="flex md:flex-row flex-col gap-x-10 relative">
            <div className="w-full relative order-2 md:order-1">
              <div className="w-full mb-5">
                <div className="text-font22 font-semibold text-[--green] mb-2">
                  Email us
                </div>
                <p className="text-font20 text-[--color] font-normal mb-1">
                  hello@chapter1.finance
                </p>
              </div>
              <div className="w-full mb-5">
                <div className="text-font22 font-semibold text-[--green] mb-2">
                  Call us
                </div>

                <p className="text-font20 text-[--color] font-normal mb-2">
                  +91 85115 46115
                </p>
              </div>
              <div className="w-full mb-10">
                <div className="text-font22 font-semibold text-[--green] mb-2">
                  Address 
                </div>
                <p className="text-font20 text-[--color] font-normal mb-1 max-w-[400px] w-full leading-[30px] capitalize">
                  404, SNS Synergy, Surat - Dumas Rd, beside Land Rover
                  Showroom, Surat, Gujarat 395007
                </p>
              </div>
              <div className="w-full relative">
                <Image
                  src={contact}
                  width={0}
                  height={0}
                  alt=""
                  className="w-full max-w-[550px] relative -bottom-[30px]"
                />
              </div>
            </div>

            <div className="w-full h-full border border-[--green] rounded-md mb-5 bg-[--white] p-4 lg:p-8 relative max-w-[500px] order-1 md:order-2">
              <Image
                src={dotted}
                width={0}
                height={0}
                alt=""
                className="max-w-[70px] -left-[80px] lg:max-w-[90px] lg:-left-[100px] xl:max-w-[150px] w-full absolute top-10 xl:-left-[170px] right-0 hidden md:block"
              />

              <Formik
                initialValues={initialValues}
                validationSchema={contactSchema}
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
                {({ errors, setFieldValue, resetForm, values }) => (
                  <Form>
                    <FormSection
                      setFieldValue={setFieldValue}
                      errors={errors}
                      values={values}
                      resetForm={resetForm}
                      isSuccess={isSuccess}
                      setSuccess={setSuccess}
                      errorMessage={errorMessage}
                      isLoading={isLoading}
                    />
                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[--dark-green] py-3 w-full"></div>
    </>
  );
};

export default ContactSection;
