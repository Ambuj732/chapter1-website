import React from "react";
import { Field } from "formik";
const InputType = ({
  type,
  placeholder,
  name,
  label,
  errors,
  touched,
  isDisabled = false,
}: any) => {
  return (
    <div className="w-full mb-4">
      <p className="text-font14 text-[--color] font-medium mb-1 capitalize">
        {label}
      </p>
      <Field
        type={type}
        placeholder={placeholder}
        disabled={isDisabled}
        name={name}
        className="border border-[--border] px-4 py-[9px] text-font14 text-[--color] font-normal bg-[--light-green] focus:outline-none rounded-sm w-full placeholder:text-[--placeholder] placeholder:capitalize"
      />
      {errors && (
        <p className="text-red text-font12 font-normal capitalize mt-1">
          {errors}
        </p>
      )}
    </div>
  );
};

export default InputType;
