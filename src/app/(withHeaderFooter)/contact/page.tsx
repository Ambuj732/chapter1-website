"use server";

import PageTitle from "@/component/PageTitle";
import ContactSection from "./ContactSection";
import TeamFriendly from "./TeamFriendly";

export async function generateMetadata() {
  return {
    title: "Contact | CHAPTER.1 – Let’s Simplify Your Startup’s Finances",
    description:
      "Have questions or need a demo? Get in touch with CHAPTER.1 — We're here to help Indian startups and MSMEs simplify their accounting journey.",
    openGraph: {
      title: "Contact | CHAPTER.1 – Let’s Simplify Your Startup’s Finances",
      description:
        "Have questions or need a demo? Get in touch with CHAPTER.1 — We're here to help Indian startups and MSMEs simplify their accounting journey.",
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
      <PageTitle titleName="Contact us" />
      <TeamFriendly />
      <ContactSection />
      <div className="w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.981538309034!2d72.76047727584374!3d21.15313298349402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04e753b258dfd%3A0x1007855a02a137d6!2sKoffeekodes%20Innovations%20Private%20Limited%20%7C%20blockchain%20Development%20in%20Germany%20%7C%20Blockchain%20Development%20in%20UK!5e0!3m2!1sen!2sin!4v1739351925304!5m2!1sen!2sin"
          className="w-full"
          height="450"
          loading="eager"
        ></iframe>
      </div>
    </>
  );
}
