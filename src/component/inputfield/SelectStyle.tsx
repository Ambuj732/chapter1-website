"use client";
import { components } from "react-select";
import { MdOutlineArrowDropDown } from "react-icons/md";

export const customStyle = {
  control: (
    styles: any,
    { isDisabled, isFocused }: { isDisabled: boolean; isFocused: boolean }
  ) => ({
    ...styles,
    borderColor: "#c4edd7!important",
    minHeight: "41px !important",
    height: "41px !important",
    fontSize: "14px !important",
    alignItems: "start !important",
    fontWeight: "400!important",
    display: "flex !important",
    outline: "none !important",
    borderRadius: "2px!important",
    backgroundColor: isDisabled ? "#ecf4f1" : "#ecf4f1", // Custom background color when disabled
    cursor: isDisabled ? "not-allowed" : "default", // Custom cursor when disabled

    "&:hover": {
      borderColor: "#c4edd7!important",
    },

    // ...(isDisabled && {
    //   backgroundColor: "#CFDFE0 !important",
    //   fontWeight: "300",
    // }),

    ...(isFocused && {
      backgroundColor: "#ecf4f1!important",
      borderColor: "#c4edd7",
    }),
  }),
  option: (styles: any) => ({
    ...styles,
    padding: "5px 5px !important",
    zIndex: "10 !important",
  }),
  dropdownIndicator: (provided: any) => ({
    ...provided,
    color: "#105f62",
  }),
  menu: (provided: any) => ({
    ...provided,
    color: " #000 !important",
    outline: "none !important",
    fontSize: "14px !important",
    zIndex: "10 !important",
  }),
  menuList: (provided: any) => ({
    ...provided,
    boxShadow:
      "rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px",
  }),
  indicatorSeparator: (provided: any) => ({
    ...provided,
    width: "0px",
    backgroundColor: "#F9F4EC",
  }),
  indicatorsContainer: (provided: any) => ({
    ...provided,
  }),
  ValueContainer: (provided: any) => ({
    ...provided,
    padding: "14px 8px !important",
    outline: "none !important",
  }),
  placeholder: (styles: any) => ({
    ...styles,
    color: "#7C7C7C",
    fontWeight: "400",
    fontSize: "14px !important",
  }),
  input: (provided: any) => ({
    ...provided,
    paddingBottom: "0px !important",
    paddingTop: "0px !important",
    margin: "0px !important",
  }),
  menuPortal: (base: any) => ({ ...base, zIndex: "20 !important" }),
};

export const DropdownIndicator = (props: any) => {
  return (
    <components.DropdownIndicator {...props}>
      <MdOutlineArrowDropDown className="size-[20px]" />
      {/* <MdOutlineArrowDropDownCircle  /> */}
    </components.DropdownIndicator>
  );
};
