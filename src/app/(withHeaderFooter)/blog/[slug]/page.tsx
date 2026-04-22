"use server";
import { getBlogBySlug } from "@/ApiServices/blog/blogServices";
import Image from "next/image";
import React from "react";
import fb from "@/img/facebook.png";
import instagram from "@/img/instagram.png";
import whatsapp from "@/img/whatsapp.png";

import Contact from "@/component/Contact";
import PageTitle from "@/component/PageTitle";
import RecentBlog from "../recentBlog";
const baseUrl = process.env.BASE_URL;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  return {
    title: blog?.data?.title,
    description: blog?.data?.title,
    keywords: blog?.data?.tags?.join(", ") || "",
    openGraph: {
      title: blog?.data?.title,
      description: blog?.data?.metaDescription,
      type: "website",
      url: `https://chapter1.in/blog/${slug}`,
      images: [
        {
          url: `${baseUrl}${blog?.data?.img}`,
          width: 1200,
          height: 630,
          alt: blog?.data?.title,
        },
      ],
    },
    twitter: {
      title: blog?.data?.title,
      description: blog?.data?.title,
      card: "summary_large_image",
      images: [
        {
          url: `${baseUrl}${blog?.data?.img}`,
          width: 1200,
          height: 630,
          alt: blog?.data?.title,
        },
      ],
    },
  };
}

export default async function page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog?.st) {
    return <div>Blog Not Found</div>;
  }

  return (
    <>
      <PageTitle titleName="Blog" />
      <div className="w-full">
        <div className="container max-w-screen-xl p-4 md:p-8 relative mx-auto overflow-x-hidden">
          <div className="grid grid-cols-12 ">
            <div className="text-2xl col-span-12  lg:col-span-7 xl:col-span-8 mb-5 sm:text-3xl md:text-2xl lg:text-3xl font-extrabold text-[--color]  uppercase leading-snug ">
              {blog?.data?.title}
            </div>
          </div>

          <div className="grid grid-cols-12 gap-x-6">
            <div className="col-span-12  lg:col-span-7 xl:col-span-8 ">
              <div className="w-full">
                {blog?.data?.img ? (
                  <Image
                    src={baseUrl + blog?.data?.img}
                    width={1000}
                    height={150}
                    alt="Financial Management"
                    className=" rounded-md  object-fit"
                  />
                ) : (
                  ""
                )}
                <div className="text-base sm:text-lg text-[--color] leading-relaxed text-justify mt-4">
                  <div
                    className="blogDescription prose max-w-full rich-content"
                    dangerouslySetInnerHTML={{
                      __html: blog?.data?.description || "",
                    }}
                  ></div>
                </div>
              </div>
            </div>
            <div className="col-span-full lg:col-span-5 xl:col-span-4">
              <RecentBlog />
            </div>
          </div>
          <div className="w-full mt-4">
            <p className="text-[18px] capitalize text-[--color] font-semibold mb-2">
              Social Network :
            </p>
            <div className="flex items-center justify-start">
              <ul className="flex items-center gap-x-3 list-none m-0 p-0">
                <li>
                  <a
                    href="https://api.whatsapp.com/send/?phone=918511546115&text&app_absent=0"
                    target="_blank"
                    aria-label="Visit our whatsapp page"
                  >
                    <Image
                      src={whatsapp}
                      width={38}
                      height={38}
                      alt="whatsapp Icon"
                      className="w-[38px] h-[38px]"
                      decoding="sync"
                      loading="eager"
                      fetchPriority="high"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/people/Chapter1/61568254454807/"
                    target="_blank"
                    aria-label="Visit our Facebook page"
                  >
                    <Image
                      src={fb}
                      width={38}
                      height={38}
                      alt="Facebook Icon"
                      className="w-[38px] h-[38px]"
                      decoding="sync"
                      loading="eager"
                      fetchPriority="high"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/chapter1.finance/"
                    target="_blank"
                    aria-label="Visit our Instagram page"
                  >
                    <Image
                      src={instagram}
                      width={38}
                      height={38}
                      alt="instagram"
                      className="w-[38px] h-[38px]"
                      decoding="sync"
                      loading="eager"
                      fetchPriority="high"
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Contact />
    </>
  );
}
