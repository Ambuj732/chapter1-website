"use server";
import About from "../../component/About";
import Contact from "../../component/Contact";
import Feacture from "../../component/Feacture";
import Module from "../../component/Module";
import SmartSolution from "../../component/SmartSolution";
import TopSection from "../../component/TopSection";

export async function generateMetadata() {
  return {
    title: "CHAPTER.1 – GST Accounting Software for Startups & MSMEs",
    description:
      "Simplify GST accounting, invoicing, and inventory management with CHAPTER.1—India’s easiest cloud-based accounting software for startups and MSMEs.",
    openGraph: {
      title: "CHAPTER.1 – GST Accounting Software for Startups & MSMEs",
      description:
        "Simplify GST accounting, invoicing, and inventory management with CHAPTER.1—India’s easiest cloud-based accounting software for startups and MSMEs.",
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

const page = () => {
  return (
    <>
      <TopSection />
      <Module />
      <Feacture />
      <SmartSolution />
      <About />
      {/* <Testimonials /> */}
      <Contact />
    </>
  );
};

export default page;
