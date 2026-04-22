"use server";

import BlogPage from "./blog";

export async function generateMetadata() {
  return {
    title: "Insights for Startups – CHAPTER.1 Blog on Accounting & Growth",
    description:
      "Read expert insights, tips, and guides on startup accounting, GST, and growth strategies — curated by CHAPTER.1 for Indian founders and MSMEs.",
    openGraph: {
      title: "Insights for Startups – CHAPTER.1 Blog on Accounting & Growth",
      description:
        "Read expert insights, tips, and guides on startup accounting, GST, and growth strategies — curated by CHAPTER.1 for Indian founders and MSMEs.",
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
  return <BlogPage />;
}
