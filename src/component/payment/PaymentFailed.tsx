"use client";
import React from "react";
import paymentFailed from "@/img/paymentFailed.svg";
import scroll from "@/img/Scroll.svg";
import Image from "next/image";
import { useRouter } from "next/navigation";
const PaymentFailed = ({
  txnId,
  productinfo,
}: {
  txnId: string;
  productinfo: string;
}) => {
  const router = useRouter();
  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-gray-50">
      <div className="w-full max-w-2xl mx-4">
        <div className="bg-[#E8F3EE] rounded-lg p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-[#F4D4D4] rounded-full flex items-center justify-center mb-4">
              <div className="w-10 h-10 bg-[#F4D4D4] rounded-full flex items-center justify-center">
                <Image
                  src={paymentFailed}
                  alt="paymentFailed"
                  className="w-7 h-7 text-white"
                />
              </div>
            </div>
            <h1 className="text-2xl font-semibold text-[#E54D4D] mb-2">
              Payment Failed
            </h1>
            <p className="text-center text-gray-600 text-sm">
              We couldn&apos;t process your payment. Please review the details
              below and try again.
            </p>
          </div>

          <div className="bg-[#D4E7DD] rounded-lg p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Image src={scroll} alt="scroll" className="w-6 h-6" />
              <h2 className="font-semibold text-[#2C6B54]">Order Summary</h2>
            </div>

            <div className="bg-white rounded p-4 mb-4">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold text-gray-800">
                    {productinfo} (Yearly)
                  </h3>
                  <p className="text-xs text-gray-500">
                    Transaction ID: {txnId}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-800">Rs. 12999</p>
                  <p className="text-xs text-gray-500">
                    Inclusive of all taxes
                  </p>
                </div>
              </div>

              <div className="bg-[#FCDEDE] border border-[#F5B8B8] rounded-lg p-4">
                <h4 className="font-semibold text-[#E54D4D] mb-2">
                  What happened?
                </h4>
                <p className="text-sm text-gray-700">
                  The transaction was rejected by your bank or payment provider.
                  No amount has been deducted from your account.
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <button
              className="px-6 py-2 border-2 border-[#2C6B54] text-[#2C6B54] rounded font-medium hover:bg-[#2C6B54] hover:text-white transition-colors"
              onClick={() => router.push("/pricing")}
            >
              BACK TO PRICING
            </button>
            {/* <button className="px-6 py-2 bg-[#D35F5F] text-white rounded font-medium">
              RETRY PAYMENT
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentFailed;
