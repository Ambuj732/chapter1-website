const Mission = ({ missionDescription, titleMain, round }: any) => {
  return (
    <div
      className={`w-full bg-[--light-green] border border-[--border] rounded-xl p-4 md:p-7  ${round}`}
    >
      <h5 className="text-font19 md:text-font30 text-[--green] font-extrabold uppercase mb-2">
        {titleMain}
      </h5>
      <div className=" w-full text-start">
        <p className="text-font16 font-normal text-[--color] leading-[26px] text-justify">
          {missionDescription}
        </p>
      </div>
    </div>
  );
};

export default Mission;
