"use client";
import Loading from "./loading";
import React, { Children } from "react";
import { useEffect, useState } from "react";
import { SiWhatsapp } from "react-icons/si";
const Template = ({ children }: any) => {
  const [LoadingToggle, setLoadingToggle] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoadingToggle(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);
  if (LoadingToggle) {
    return <Loading />;
  }
  return (
    <div>
      {children}
      <a
        href="https://api.whatsapp.com/send/?phone=918511546115&text&app_absent=0"
        className="float"
        target="_blank"
      >
        <SiWhatsapp className="text-white" />
      </a>
    </div>
  );
};

export default Template;
