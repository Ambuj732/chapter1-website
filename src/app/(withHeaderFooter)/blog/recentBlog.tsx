"use client";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { IoSearchOutline } from "react-icons/io5";
import Image from "next/image";
import axios from "axios";

export default function RecentBlog() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  const [loading, setLoading] = useState<boolean>(true);
  const [blog, setBlog] = useState<any>([]);
  const [searching, setSearching] = useState<string>("");
  const router = useRouter();

  const getBlogList = useCallback(async () => {
    try {
      const result = await axios.post(`${baseUrl}/client/blogs`, {
        page: 1,
        limit: 10,
        term: searching,
      });
      if (result?.data?.st) {
        setLoading(false);
        setBlog(result?.data?.data);
      }
    } catch (error) {
      setLoading(false);
      console.log("error::: ", error);
    }
  }, [searching]);

  useEffect(() => {
    getBlogList();
  }, [searching]);

  if (loading) {
    return <>Loading...</>;
  }

  return (
    <div className="w-full mt-3 md:mt-0">
      <div className="w-full  flex justify-around  items-center border rounded-full p-1 px-2 hover:border-[--green] mb-5">
        <input
          className="w-full p-1 outline-none px-2 hover:text-[--green]"
          type="text"
          placeholder="Search"
          onChange={(e) => setSearching(e.target.value)}
        />
        <IoSearchOutline
          className="text-[--green] mr-6 w-10 h-5 cursor-pointer"
          onClick={() => getBlogList()}
        />
      </div>
      {blog?.length > 0 ? (
        blog?.map((item: any) => (
          <div
            className=" w-full flex gap-2 hover:shadow-lg mb-4 border border-[--border] p-1"
            key={item?.id}
          >
            <div className="w-[50%] p-2">
              {item?.img ? (
                <Image
                  src={baseUrl + item?.img}
                  width={210}
                  height={10}
                  alt="Financial Management"
                  className=" shadow-lg rounded-md  object-cover cursor-pointer"
                  onClick={() => router.push(`/blog/${item?.slug}`)}
                />
              ) : (
                <Image
                  src={blog}
                  width={210}
                  height={10}
                  alt="Financial Management"
                  className=" shadow-lg rounded-md  object-cover"
                />
              )}
            </div>
            <div
              className="w-[50%] break-words flex flex-col"
              onClick={() => router.push(`/blog/${item?.slug}`)}
            >
              <span className=" cursor-pointer text-wrap hover:text-[--green]">
                {item?.title}
              </span>
            </div>
          </div>
        ))
      ) : (
        <p className="text-center text-[--green] font-bold py-10">
          No Data Found
        </p>
      )}
    </div>
  );
}
