const BoxValue = ({ titleName, description }: any) => {
  return (
    <div className="w-full bg-[--light-green] rounded-md p-7 mb-4 lg:h-full border border-[--border]">
      <h2 className="text-font22 text-[--green] uppercase font-extrabold mb-3">
        {titleName}
      </h2>
      <p className="text-font16 font-normal text-[--color] leading-[26px] text-justify">
        {description}
      </p>
    </div>
  );
};

export default BoxValue;
