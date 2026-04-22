"use server";
import Contact from "@/component/Contact";
import FeactureDetails from "./FeactureDetails";
import FeactureTop from "./FeactureTop";

export async function generateMetadata() {
  return {
    title:
      "Features | CHAPTER.1 – Modern Accounting Software for Startups & MSMEs",
    description:
      "Explore CHAPTER.1's powerful features — from invoicing to GST reports — built to streamline accounting for Indian startups and growing MSMEs.",
    openGraph: {
      title:
        "Features | CHAPTER.1 – Modern Accounting Software for Startups & MSMEs",
      description:
        "Explore CHAPTER.1's powerful features — from invoicing to GST reports — built to streamline accounting for Indian startups and growing MSMEs.",
      type: "website",
      siteName: "chapter1.finance",
      url: "https://chapter1.finance",
      images: [
        {
          url: "https://chapter1.finance/og.png",
        },
      ],
    },
  };
}

export default async function Page() {
  return (
    <>
      <FeactureTop />
      <FeactureDetails />
      <Contact />
    </>
  );
}
