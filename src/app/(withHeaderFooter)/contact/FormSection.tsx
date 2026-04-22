"use client";
import { ButtonLoader } from "@/component/ButtonLoader";
import InputSelect from "@/component/inputfield/InputSelect";
import InputType from "@/component/inputfield/InputType";
import { Field } from "formik";
import { useEffect } from "react";

const FormSection = ({
  setFieldValue,
  errors,
  values,
  resetForm,
  isSuccess,
  setSuccess,
  errorMessage,
  isLoading,
}: any) => {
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

  useEffect(() => {
    if (isSuccess) {
      setTimeout(() => setSuccess(false), 5000);
    }
  }, [isSuccess, setSuccess]);
  return (
    <>
      <div className="w-full">
        <InputType
          label="Full Name"
          placeholder="enter your full name"
          type="text"
          name="name"
          errors={errors.name}
        />
        <InputType
          label="Company Name"
          placeholder="Enter Your Company Name"
          type="text"
          name="companyName"
          errors={errors.companyName}
        />

        <InputSelect
          label="Type of business"
          options={options}
          value={values.businessType}
          defaultValue="businessType"
          handleChange={(e: any) => {
            setFieldValue("businessType", e.value);
          }}
          errors={errors.businessType}
        />

        <InputType
          label="email address"
          placeholder="Enter Your Email Address"
          type="email"
          name="email"
          errors={errors.email}
        />
        <div className="w-full mb-4">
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
        <div className="w-full mb-4">
          <p className="text-font14 text-[--color] font-medium mb-1">
            Reason for contact
          </p>
          <Field
            as="textarea"
            rows={4}
            placeholder="Reason for contact"
            name="reason"
            className="border border-[--border] px-4 py-[9px] text-font14 text-[--color] font-normal bg-[--light-green] focus:outline-none rounded-sm w-full placeholder:text-[--placeholder] placeholder:capitalize"
            onChange={(e: any) => setFieldValue("reason", e?.target?.value)}
          />

          {errors && (
            <p className="text-red-500 text-font12 font-normal capitalize mt-1">
              {errors.reason}
            </p>
          )}
        </div>

        {isSuccess && (
          <div
            className={`mb-4 p-2 ${
              errorMessage?.status ? "bg-[--box]" : "bg-red-900 text-white"
            } col-span-full rounded-md animate-slideInOut`}
          >
            <p className="text-sm text-center">{errorMessage.message}</p>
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
          <button type="submit" className="button w-full" disabled={isLoading}>
            {isLoading ? <ButtonLoader /> : "Submit"}
          </button>
        </div>
      </div>
    </>
  );
};

export default FormSection;
