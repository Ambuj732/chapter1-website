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
      <PageTitle titleName="Refund Policy" />
      <div className="container max-w-screen-xl py-5 relative px-4 mx-auto overflow-x-hidden">
        <div className="w-full mb-4">
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            At CHAPTER.1, we aim to provide reliable and high-quality
            cloud-based accounting software. Please read our refund policy
            carefully before making a purchase.
          </p>
          <h4 className="text-font19 font-extrabold text-[--color] mb-3">
            1. Subscription Plans
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-3">
            CHAPTER.1 operates on a subscription-based model (monthly,
            quarterly, yearly, or promotional plans). Once a subscription is
            activated, it grants immediate access to our software and services.
          </p>
          <h4 className="text-font19 font-extrabold text-[--color] mb-3">
            2. Free Trial / Free Plan
          </h4>
          <ul className="list-disc list-inside">
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              If a free plan or free trial is available, users are encouraged to
              evaluate the software before upgrading.
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Refunds will not be provided for dissatisfaction after upgrading
              if a free option was already available.
            </li>
          </ul>
          <h4 className="text-font19 font-extrabold text-[--color] mb-3 mt-3">
            3. Refund Eligibility
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            Refunds are applicable only under the following conditions:
          </p>
          <ul className="list-disc list-inside">
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Duplicate payment made by mistake
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Technical issue from CHAPTER.1’s side that prevents access to the
              software and cannot be resolved within a reasonable time
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Payment deducted but subscription not activated
            </li>
          </ul>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            All refund requests must be raised within 7 days of payment.
          </p>
          <h4 className="text-font19 font-extrabold text-[--color] mb-3 mt-3">
            4. Non-Refundable Cases
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            Refunds will not be provided in the following cases:
          </p>
          <ul className="list-disc list-inside">
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Change of mind after purchase
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Lack of usage or partial usage of the subscription
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-3">
              Incompatibility with third-party software or devices
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-3">
              Failure to cancel subscription before renewal
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-3">
              Promotional, discounted, or special offer plans
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-3">
              E-Invoice credits, pay-per-invoice charges, or usage-based
              services
            </li>
          </ul>
          <h4 className="text-font19 font-extrabold text-[--color] mb-3 mt-3">
            5. Cancellation Policy
          </h4>
          <ul className="list-disc list-inside">
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Users may cancel their subscription at any time.
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Cancellation will stop future renewals, but no refund will be
              issued for the remaining subscription period.
            </li>
          </ul>
          <h4 className="text-font19 font-extrabold text-[--color] mb-3 mt-3">
            6. Refund Process
          </h4>
          <ul className="list-disc list-inside">
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Approved refunds will be processed within 7–10 business days.
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Refunds will be credited to the original payment method only.
            </li>
            <li className="text-font15 leading-[25px] font-normal text-[--color] mb-1">
              Transaction charges, taxes, or gateway fees (if any) are
              non-refundable.
            </li>
          </ul>
          <h4 className="text-font19 font-extrabold text-[--color] mb-3 mt-3">
            7. Changes to This Policy
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            CHAPTER.1 reserves the right to modify or update this refund policy
            at any time without prior notice. Changes will be effective
            immediately upon posting on our website.
          </p>

          <h4 className="text-font19 font-extrabold text-[--color] mb-3 mt-3">
            8. Contact Us
          </h4>
          <p className="text-font16 leading-[25px] font-normal text-[--color] mb-4">
            For refund or payment-related queries, please contact:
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
