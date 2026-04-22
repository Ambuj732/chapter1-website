"use client";
import React from "react";
import Image from "next/image";
import payment from "@/img/payment.svg";
import scroll from "@/img/Scroll.svg";
import pdfMake from "pdfmake/build/pdfmake";
import { PaymentSlip } from "@/pdfComponents/payment/PaymentSlip";

const PaymentSuccessful = ({
  txnId,
  amount,
  productinfo,
}: {
  txnId: string;
  amount: string;
  productinfo: string;
}) => {
  const DownloadReceipt = async () => {
    const receipt = await PaymentSlip({
      txnId: txnId,
      amount: amount,
      plan: productinfo,
    });
    pdfMake.createPdf(receipt).download("receipt.pdf");
  };
  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-gray-50">
      <div className="w-full max-w-2xl mx-4">
        <div className="bg-[#E8F3EE] rounded-lg p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="w-12 h-12 bg-[#D4E7DD] rounded-full flex items-center justify-center mb-4 border border-gray-50 ">
              <Image src={payment} alt="payment" className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-semibold text-[#43916F] mb-2">
              Payment Successful!
            </h1>
            <div className="text-center text-gray-600 text-sm">
              <p>
                Thank you for your purchase. Your account has been upgraded to
                the <span className="font-extrabold">{productinfo}</span>
              </p>
              <p>Full accounting control is now at your fingertips.</p>
            </div>
          </div>

          <div className="bg-[#D4E7DD] rounded-lg p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Image src={scroll} alt="scroll" className="w-6 h-6" />
              <h2 className="font-bold text-[#246059] ">Order Summary</h2>
            </div>

            <div className="bg-white rounded p-4 mb-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-gray-800">
                    {productinfo} (Yearly)
                  </h3>
                  <p className="text-xs text-gray-500">
                    Transaction ID: {txnId}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-800">
                    Rs. {amount}
                  </p>
                  <p className="text-xs text-gray-500">
                    Inclusive of all taxes
                  </p>
                </div>
              </div>

              <div className="border-t pt-3">
                <h4 className="font-semibold text-gray-800 mb-1">
                  Account Creation in Progress
                </h4>
                <p className="text-xs text-gray-600">
                  Thank you for registering with{" "}
                  <span className="font-extrabold">CHAPTER.1</span>
                </p>
                <p className="text-xs text-gray-600">
                  Our team is currently creating your User ID and Password.
                </p>
                <p className="text-xs text-gray-600">
                  Your login credentials will be shared with you shortly via
                  your registered email address.
                </p>
                <p className="text-xs text-gray-600">
                  Please keep an eye on your inbox.
                </p>
                <p className="text-xs text-gray-600">
                  For urgent access, feel free to contact us.
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            {/* <button className="px-6 py-2 border-2 border-[#43916F] text-[#43916F] rounded font-medium hover:bg-[#43916F] hover:text-white transition-colors">
              CONTINUE
            </button> */}
            <button
              className="px-6 py-2 bg-[#43916F] text-white rounded font-medium hover:bg-[#367a5c] transition-colors"
              onClick={() => {
                DownloadReceipt();
              }}
            >
              PRINT RECEIPT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccessful;
