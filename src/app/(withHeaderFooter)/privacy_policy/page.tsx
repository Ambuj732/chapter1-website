"use server";
import type { Metadata } from "next";
import PageTitle from "@/component/PageTitle";
import React from "react";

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
      <PageTitle titleName="Privacy and Policy" />
      <div className="container max-w-screen-xl py-5 relative px-4 mx-auto overflow-x-hidden">
        <div className="w-full mb-4">
          <h2 className="text-font22 md:text-font25 font-extrabold text-[--color] mb-3 uppercase">
            Committed to Your Privacy and Security
          </h2>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            At CHAPTER.1 your privacy is our top priority. We outline how we
            collect, use and protect information and also control personal data
            provided to us while one accesses the website or our services. By
            visiting or accessing the site, you agree to those practices
            specified by this Privacy Policy.
          </p>
          <h4 className="text-font19 font-extrabold text-[--color] mb-3">
            1. Information We Collect
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-3">
            We collect the following types of information
          </p>
          <div className="w-full">
            <h4 className="text-font19 font-extrabold text-[--color] mb-3">
              a) Personal Data:
            </h4>
            <p className="text-font16 leading-[25px] font-normal text-[--color] mb-3">
              We collect the following personal information each time you
              request a form, sign up for our newsletter, or otherwise
              communicate with us.
            </p>
            <ul className="list-disc list-inside">
              <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
                Name
              </li>
              <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
                Email address
              </li>
              <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
                Phone number
              </li>
              <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
                Other details you provide by consent.
              </li>
            </ul>
          </div>
          <div className="w-full mb-4">
            <h4 className="text-font19 font-extrabold text-[--color] mb-3">
              b) Non-Identifying Information:
            </h4>
            <p className="text-font16 leading-[25px] font-normal text-[--color] mb-3">
              We gather some non-personal identification information
              automatically, including:
            </p>
            <ul className="list-disc list-inside">
              <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
                Browser type
              </li>
              <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
                Device information
              </li>
              <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
                IP address
              </li>
              <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
                Website usage data, including pages viewed, time spent, and
                referring URLs.
              </li>
            </ul>
          </div>
          <h4 className="text-font19 font-extrabold text-[--color] mb-3">
            2. How We Use Your Information
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            The information we obtained is used to
          </p>
          <ul className="list-disc list-inside">
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Provide, operate, and improve our services.
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Personalize your experience on our website.
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Provide customer support by answering your questions
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Newsletters, updates and other promotional materials.
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Analyze website usage and performance.
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Ensure the website is secure.
            </li>
          </ul>
          <h4 className="text-font19 font-extrabold text-[--color] mb-3 mt-3">
            3. How We Protect Your Information
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            We shall protect your personal information from unauthorized access,
            alteration, disclosure, or destruction by taking adequate technical
            and organizational measures.
          </p>
          <ul className="list-disc list-inside">
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Encryption of sensitive data
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Regular security audit
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Limited access to personal information
            </li>
          </ul>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            We do our best to protect your given personal data, but no system
            can guarantee complete security from any transmission in the nature
            of the Internet.
          </p>
          <h4 className="text-font19 font-extrabold text-[--color] mb-3 mt-3">
            4. Cookies and Tracking Technologies
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            Our site cookies and other technologies will be utilizing to
          </p>
          <ul className="list-disc list-inside">
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Enhance user experience
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Remember your preferences
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-3">
              Monitor website traffic and user activities.
            </li>
          </ul>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            You can set up your web browser settings to refuse cookies or let
            you know whenever it&apos;s receiving cookies. However, keep in mind
            that some of our sites&apos; features won&apos;t be fully
            experienced if you don&apos;t allow cookies.
          </p>
          <h4 className="text-font19 font-extrabold text-[--color] mb-3 mt-3">
            5. Sharing Your Information
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            We don&apos;t sell, trade, or otherwise transfer to outside parties
            your personally identifiable information. However, we might share
            some information with some third parties who are listed below.
          </p>
          <ul className="list-disc list-inside">
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              With service providers and partners that help us in running our
              website and services.
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              When required by the law or in accordance to legal request
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-3">
              To protect the rights, property, or safety and that of others
            </li>
          </ul>
          <h4 className="text-font19 font-extrabold text-[--color] mb-3 mt-3">
            6. Third-Party Links
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            Our web site includes links to websites controlled neither by us.
            Each time you access and use any third party&apos;s site you visit,
            its privacy policy shall apply to you. Please refer to their privacy
            policies prior to submitting any personal information there.
          </p>
          <h4 className="text-font19 font-extrabold text-[--color] mb-3 mt-3">
            7. Your Rights
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            Depending on your location, you will have the following rights to
            your personal information:
          </p>
          <ul className="list-disc list-inside">
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Any personal data we hold about you can be requested for access.
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Suggest correction in data that is wrong or vague.
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-3">
              Removal-in ask for the removal of personal details.
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-3">
              Inquire about constraints on the handling of your data.
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-3">
              Object to certain forms of data processing.
            </li>
          </ul>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            To exercise these rights please contact us. We will first need to
            verify your identity before processing your request.
          </p>
          <h4 className="text-font19 font-extrabold text-[--color] mb-3 mt-3">
            8.Changes to This Privacy Policy
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            We may update, modify or revise the Privacy Policy from time to time
            to reflect changes in our practices or in the applicable legal
            requirements. We will post such changes. We encourage you to check
            back periodically.
          </p>
          <h4 className="text-font19 font-extrabold text-[--color] mb-3 mt-3">
            9. Contact Us
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            If you have any questions or concerns about this Privacy Policy or
            our data practices, please contact us We may adjust or update this
            Privacy Notice from time to time based on changes in our operations
            or at: <strong>CHAPTER.1</strong>
          </p>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            <strong>Email:</strong> hello@chapter1.finance
          </p>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            <strong>Phone:</strong> +91 85115 46115
          </p>
          <p className="text-font16 leading-[25px] font-normal text-[--color]">
            Thank you for trusting CHAPTER.1 Your privacy matters to us.
          </p>
        </div>
      </div>
    </div>
  );
}
