"use client";
import PaymentFailed from "@/component/payment/PaymentFailed";
import PaymentSuccessful from "@/component/payment/PaymentSuccessful";
import { useSearchParams } from "next/navigation";
import React from "react";

const PaymentStatus = () => {
  const searchParams = useSearchParams();
  const status = searchParams.get("status");
  const txnid = searchParams.get("txnid");
  const amount = searchParams.get("amount");
  const verified = searchParams.get("verified");
  const productinfo = searchParams.get("productinfo");

  return (
    <div>
      {status === "success" ? (
        <PaymentSuccessful
          txnId={txnid || ""}
          amount={amount || ""}
          productinfo={productinfo || ""}
        />
      ) : (
        <PaymentFailed txnId={txnid || ""} productinfo={productinfo || ""} />
      )}
    </div>
  );
};

export default PaymentStatus;
