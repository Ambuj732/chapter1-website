import Image from "next/image";
import Load from "../Image/478.gif";

export const ButtonLoader = () => {
  return (
    <div className="flex justify-center items-center py-[3px] px-[3px]">
      <Image src={Load} className="size-[12px] sm:size-[15px]" alt="Loader" />
    </div>
  );
};
