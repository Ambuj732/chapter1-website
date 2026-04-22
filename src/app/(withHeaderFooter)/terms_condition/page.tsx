"use server";
import PageTitle from "@/component/PageTitle";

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

export default async function Page() {
  return (
    <div className="w-full border-b border-[--border]">
      <PageTitle titleName="Terms And Conditions" />
      <div className="container max-w-screen-xl py-5 relative px-4 mx-auto overflow-x-hidden">
        <div className="w-full mb-4">
          <h4 className="text-font20 font-extrabold text-[--color] mb-3 uppercase">
            1.⁠ ⁠ACCEPTANCE OF TERMS
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            By accessing the CHAPTER.1 website or using our services, you
            acknowledge that you have read, understood, and agreed to be bound
            by these Terms and Conditions, along with all applicable laws and
            regulations.
          </p>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            If you do not agree with any of these terms, you may not use our
            website or services.
          </p>
          <p className="text-font16 leading-[25px] font-normal text-[--color]">
            CHAPTER.1, a brand under TREASURE LOG PVT. LTD., reserves the right
            to modify or update these Terms and Conditions at any time without
            prior notice. Any changes will take effect immediately upon being
            posted on our website. It is your responsibility to review these
            Terms periodically.
          </p>
        </div>
        <div className="w-full mb-4">
          <h4 className="text-font20 font-extrabold text-[--color] mb-3 uppercase">
            2. ⁠USE OF SERVICES
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            When using the services provided by CHAPTER.1, you agree to act
            lawfully, responsibly, and in accordance with all applicable
            regulations. You must not engage in activities that may harm or
            disrupt our platform’s proper functionality.
          </p>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            The use of automated systems such as bots, scrapers, or similar
            technologies to access or collect data from our site is strictly
            prohibited. Uploading, distributing, or transmitting harmful
            content, including viruses or malicious software, is also not
            permitted.
          </p>
          <p className="text-font16 leading-[25px] font-normal text-[--color]">
            CHAPTER.1 reserves the right to restrict, suspend, or terminate
            access to any user found engaging in misuse, suspicious, or
            unauthorized activities. Responsible usage ensures a secure and
            efficient environment for all users.
          </p>
        </div>
        <div className="w-full mb-4">
          <h4 className="text-font20 font-extrabold text-[--color] mb-3 uppercase">
            3. USER ACCOUNTS
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            Certain features of CHAPTER.1 require you to create an account. By
            registering, you agree to provide accurate and up-to-date
            information. You are solely responsible for maintaining the
            confidentiality of your account credentials and for all actions
            performed under your account.
          </p>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            If you become aware of any unauthorized access or security breach,
            you must immediately notify CHAPTER.1. We reserve the right to
            suspend or terminate any account that violates these Terms and
            Conditions.
          </p>
        </div>
        <div className="w-full mb-4">
          <h4 className="text-font20 font-extrabold text-[--color] mb-3 uppercase">
            4. ⁠INTELLECTUAL PROPERTY
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            All content on this website, including but not limited to text,
            graphics, logos, images, and software, is the property of CHAPTER.1
            or its licensors and is protected under applicable copyright,
            trademark, and intellectual property laws.
          </p>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            You may not reproduce, distribute, modify, publish, or use any part
            of the content without prior written consent from TREASURE LOG PVT.
            LTD.
          </p>
        </div>
        <div className="w-full mb-4">
          <h4 className="text-font20 font-extrabold text-[--color] mb-3 uppercase">
            5. THIRD-PARTY LINKS
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            Our website may contain links to third-party websites, services, or
            resources. These are provided for convenience only. CHAPTER.1 and
            TREASURE LOG PVT. LTD. do not control or endorse any third-party
            content and are not responsible for their accuracy, policies, or
            practices. Access to these third-party sites is at your own risk.
          </p>
        </div>
        <div className="w-full mb-4">
          <h4 className="text-font20 font-extrabold text-[--color] mb-3 uppercase">
            6. TERMINATION
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            CHAPTER.1 aims to provide fair and equal access to all users.
            However, we reserve the right to suspend or terminate any user
            account or service access—temporarily or permanently—with or without
            notice, if a violation of these Terms and Conditions is detected.
            Upon termination, your right to use the services will immediately
            cease.
          </p>
        </div>
        <div className="w-full mb-4">
          <h4 className="text-font20 font-extrabold text-[--color] mb-3 uppercase">
            7. ⁠GOVERNING LAW
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            These Terms and Conditions shall be governed by and construed in
            accordance with the laws of INDIA. Any dispute or difference arising
            under or in connection with these Terms shall be subject exclusively
            to the jurisdiction of the competent courts in SURAT, GUJARAT,
            INDIA.
          </p>
        </div>
        <div className="w-full mb-4">
          <h4 className="text-font20 font-extrabold text-[--color] mb-3 uppercase">
            8. CONTACT US
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-3">
            If you have any questions, concerns, or feedback regarding these
            Terms and Conditions, please contact us at:
          </p>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-3">
            <strong>Email:</strong> hello@chapter1.finance
          </p>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-3">
            <strong>Phone:</strong> +91 85115 46115
          </p>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-3">
            <strong>Address:</strong> 404, SNS Synergy, Surat - Dumas Rd, beside
            Land Rover Showroom, Surat, Gujarat 395007
          </p>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-3">
            Thank you for choosing CHAPTER.1. We are committed to providing
            secure, reliable, and high-quality services that help your business
            grow efficiently.
          </p>
        </div>
      </div>
    </div>
  );
}
