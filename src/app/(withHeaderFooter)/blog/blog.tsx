"use client";

import Loading from "@/app/loading";
import Contact from "@/component/Contact";
import PageTitle from "@/component/PageTitle";
import Pagination from "@/component/Pagination";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const BlogPage = () => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [pageNumber, setPageNumber] = useState(1);
  const [totalRows, setTotalRows] = useState(0);
  const [pageRows, setPageRows] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const getBlogList = async () => {
    try {
      setLoading(true);
      const data = {
        page: pageNumber,
        limit: 20,
        term: "",
      };
      const result = await axios.post(`${baseUrl}/client/blogs`, data);
      if (result?.data?.st) {
        setData(result?.data?.data);
        setTotalRows(result?.data?.total_rows);
        setPageRows(result?.data?.data?.length || 0);
        setTotalPages(result?.data?.total_pages);
      } else {
        toast.error(result?.data?.msg || "Unknown error occurred");
      }
    } catch (error) {
      toast.error("Error while fetching!");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getBlogList();
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <>
      <PageTitle titleName="blogs" />
      <div className=" w-full">
        <div className="container max-w-screen-xl py-6 lg:py-10 relative px-4 mx-auto overflow-x-hidden ">
          <div className="w-full">
            <div className="w-full">
              {data.length > 0 ? (
                data?.map((item: any, index: number) => (
                  <Link href={`/blog/${item?.slug}`} key={index}>
                    <div className="border border-[--border] w-full p-2 mb-4 block md:flex gap-x-4 items-center shadow-lg hover:shadow-xl transition-all duration-300">
                      {item?.img ? (
                        <Image
                          src={baseUrl + item?.img}
                          alt={item?.title}
                          width={300}
                          height={150}
                          className="rounded-md cursor-pointer object-cover hover:transition-all duration-300 w-full md:w-auto"
                        />
                      ) : (
                        ""
                      )}
                      <div className="w-full mt-4 md:mt-0">
                        <div className="cursor-pointer hover:text-[--green] transition-all duration-300 mb-2  font-bold text-font19 leading-[28px] md:text-font22 text-[--color] ">
                          {item?.title}
                        </div>
                        <span className=" line-clamp-1 cursor-pointer hover:text-[--green] transition-all duration-300 text-font18  font-medium text-lg text-truncate text-gray-500">
                          <p>
                            {
                              new DOMParser().parseFromString(
                                item?.description,
                                "text/html",
                              ).body.textContent
                            }
                          </p>
                        </span>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <p>Blog Not Found</p>
              )}
            </div>
          </div>
          <Pagination
            totalPages={totalPages}
            pageNumber={pageNumber}
            totalRows={totalRows}
            setPageNumber={setPageNumber}
            pageRows={pageRows}
          />
        </div>
      </div>
      <Contact />
    </>
  );
};

export default BlogPage;
