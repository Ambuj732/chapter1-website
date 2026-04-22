import { community } from "@/lib";
const Community = () => {
  return (
    <>
      <div className="w-full text-center lg:mt-8">
        <div className="text-font40 leading-[50px] lg:text-[60px] lg:leading-[70px] font-extrabold text-[--green] mb-3 capitalize">
          {community[0].titleComm}
        </div>
        <p className="text-font16 font-normal text-[--color] leading-[23px] max-w-[800px] w-full mx-auto mb-4">
          {community[0].description}
        </p>
        <h4 className="text-font20 font-extrabold text-[--color] uppercase">
          {community[0].label}
        </h4>
      </div>
    </>
  );
};

export default Community;
