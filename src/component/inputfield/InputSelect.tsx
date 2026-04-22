import Select from "react-select";
import { customStyle } from "./SelectStyle";
const InputSelect = ({ label, options, handleChange, errors, value }: any) => {
  return (
    <div className="w-full mb-4">
      <p
        id={`${label}-label`}
        className="text-font14 text-[--color] font-medium mb-1 capitalize"
      >
        {label}
      </p>
      <Select
        aria-labelledby={`${label}-label`}
        onChange={handleChange}
        options={options}
        styles={customStyle}
        value={
          options.find((option: { value: any }) => option.value === value) ||
          null
        }
        theme={(theme: any) => ({
          ...theme,
          borderRadius: 0,
          colors: {
            ...theme.colors,
            primary: "#105f62",
            primary25: "#bedacf",
          },
        })}
        aria-label={label}
      />
      {errors && (
        <p className="text-red text-font12 font-normal capitalize mt-1">
          {errors}
        </p>
      )}
    </div>
  );
};

export default InputSelect;
