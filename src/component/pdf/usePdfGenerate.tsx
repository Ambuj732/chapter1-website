"use client";
import { baseUrl } from "@/lib/Url";
import { SalesPurchaseFullPortraitPdf } from "@/pdfComponents/invoice/full_portrait/full_portrait";
import { SalesPurchaseHalfPortraitPdf } from "@/pdfComponents/invoice/half_portrait/half_portrait";
import { SalesPurchaseLandscapePdf } from "@/pdfComponents/invoice/landscape/landscape";
import { SalesPurchaseNewPortraitPdf } from "@/pdfComponents/invoice/new_portrait/new_portrait";
import { NewPortraitThreePdf } from "@/pdfComponents/invoice/NewPortraitThreePdf/NewPortraitThreePdf";
import { NewPortraitTwoPdf } from "@/pdfComponents/invoice/NewPortraitTwoPdf/NewPortraitTwoPdf";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import toast from "react-hot-toast";

const usePdfGenerate = (encryptdata: string, isDemo: boolean) => {
  const [allData, setAllData] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [inValidUrl, setInValidUrl] = useState(false);
  const [response, setResponse] = useState(""); 
  const router = useRouter();

  const DownloadPdfById = useCallback(
    async ({ defaultEncryptdata = encryptdata, isDemoOrNot = isDemo }) => {
      if (!defaultEncryptdata) {
        return toast.error("Invalid Invoice");
        // return router.push("/");
      }
      setLoading(true);
      try {
        const existingObj = {
          payload: encryptdata,
        };
        const staticUrl = isDemoOrNot
        ? "https://dev.chapter1.finance"
        : baseUrl;
        const result = await axios.post(
          `${staticUrl}/client/invoice/download`,
          {
            ...existingObj,
          }
        );
        if (result?.data?.st) {
          const All = result.data.data;
          setResponse(new Date().toISOString());
          setAllData(All);
          setLoading(false);
          let docDefinition: any;
          if (All?.settings?.designType === "PORTRAIT_FULL") {
            docDefinition = await SalesPurchaseFullPortraitPdf({
              pdfData: All,
              isCurrencyRate: false,
            });
          } else if (All?.settings?.designType === "PORTRAIT_HALF") {
            docDefinition = await SalesPurchaseHalfPortraitPdf({
              pdfData: All,
              isCurrencyRate: false,
            });
          } else if (All?.settings?.designType === "PORTRAIT_FULL1") {
            docDefinition = await SalesPurchaseNewPortraitPdf({
              pdfData: All,
              isCurrencyRate: false,
            });
          } else if (All?.settings?.designType === "PORTRAIT_FULL2") {
            docDefinition = await NewPortraitTwoPdf({
              pdfData: All,
              isCurrencyRate: false,
            });
          } else if (All?.settings?.designType === "PORTRAIT_FULL3") {
            docDefinition = await NewPortraitThreePdf({
              pdfData: All,
              isCurrencyRate: false,
            });
          } else if (All?.settings?.designType === "LANDSCAPE") {
            docDefinition = await SalesPurchaseLandscapePdf({
              pdfData: All,
              isCurrencyRate: false,
            });
          } else if (All?.settings?.designType === "THERMAL") {
            docDefinition = await SalesPurchaseHalfPortraitPdf({
              pdfData: All,
              isCurrencyRate: false,
            });
          }
          if (docDefinition) {
            setInValidUrl(false);
            return docDefinition;
          }
        } else {
          toast.error("Invalid Url");
          setLoading(false);
          setInValidUrl(true);
          // return router.push("/");
        }
      } catch (error) {
        toast.error("error during getting data..");
        setLoading(false);
        // return router.push("/");
      } finally {
        setLoading(false);
      }
    },
    [encryptdata, isDemo]
  );

  return useMemo(
    () => ({
      allData,
      loading,
      response,
      setResponse,
      DownloadPdfById,
      inValidUrl,
    }),
    [allData, loading, response, DownloadPdfById, inValidUrl]
  );
};

export default usePdfGenerate;
