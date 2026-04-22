"use client";
import usePdfGenerate from "@/component/pdf/usePdfGenerate";
import { SalesPurchaseFullPortraitPdf } from "@/pdfComponents/invoice/full_portrait/full_portrait";
import { SalesPurchaseHalfPortraitPdf } from "@/pdfComponents/invoice/half_portrait/half_portrait";
import { SalesPurchaseLandscapePdf } from "@/pdfComponents/invoice/landscape/landscape";
import { SalesPurchaseNewPortraitPdf } from "@/pdfComponents/invoice/new_portrait/new_portrait";
import { NewPortraitThreePdf } from "@/pdfComponents/invoice/NewPortraitThreePdf/NewPortraitThreePdf";
import { NewPortraitTwoPdf } from "@/pdfComponents/invoice/NewPortraitTwoPdf/NewPortraitTwoPdf";
import {
  configurePdfMakeFonts,
  downloadPdf,
  PdfAddress,
  printPdfInSamePage,
} from "@/pdfComponents/invoiceUtils";
import Image from "next/image";
import { useParams, useSearchParams } from "next/navigation";
import pdfMake from "pdfmake/build/pdfmake";
import { useEffect, useState } from "react";
import logo from "@/img/logo.svg";
import chapter1LogoIcon from "@/img/chapter1LogoIcon.png";
import treasureLogoIcon from "@/img/treasurelog.png";
import appStoreIcon from "@/img/app-store.png";
import download from "@/img/download.png";
import gPay from "@/img/g-pay.png";
import googlePlay from "@/img/google-play.png";
import monitor from "@/img/monitor.png";
import qrCode from "@/img/qrCode.svg";
import { TDocumentDefinitions } from "pdfmake/interfaces";
import NotFoundImg from "@/img/404.png";
import Loaders from "@/component/Loaders";
import { baseUrl } from "@/lib/Url";

const Page = () => {
  const params = useParams();
  const search = useSearchParams();
  const encryptdata = (params?.inv as string) || "";
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [pdfDocData, setPdfDocData] = useState<TDocumentDefinitions | null>(
    null,
  );
  configurePdfMakeFonts();

  const { DownloadPdfById, allData, inValidUrl, loading } = usePdfGenerate(
    encryptdata,
    search.get("isDemo") === "true",
  );
  useEffect(() => {
    if (encryptdata && encryptdata !== "") {
      DownloadPdfById({
        defaultEncryptdata: encryptdata,
        isDemoOrNot: search.get("isDemo") === "true",
      });
    }
  }, [encryptdata]);

  useEffect(() => {
    if (allData && allData?.settings) {
      const generatePdf = async () => {
        let docDefinition: any;
        if (allData?.settings?.designType === "PORTRAIT_FULL") {
          docDefinition = await SalesPurchaseFullPortraitPdf({
            pdfData: allData,
            isCurrencyRate: false,
          });
        } else if (allData?.settings?.designType === "PORTRAIT_HALF") {
          docDefinition = await SalesPurchaseHalfPortraitPdf({
            pdfData: allData,
            isCurrencyRate: false,
          });
        } else if (allData?.settings?.designType === "PORTRAIT_FULL1") {
          docDefinition = await SalesPurchaseNewPortraitPdf({
            pdfData: allData,
            isCurrencyRate: false,
          });
        } else if (allData?.settings?.designType === "PORTRAIT_FULL2") {
          docDefinition = await NewPortraitTwoPdf({
            pdfData: allData,
            isCurrencyRate: false,
          });
        } else if (allData?.settings?.designType === "PORTRAIT_FULL3") {
          docDefinition = await NewPortraitThreePdf({
            pdfData: allData,
            isCurrencyRate: false,
          });
        } else if (allData?.settings?.designType === "LANDSCAPE") {
          docDefinition = await SalesPurchaseLandscapePdf({
            pdfData: allData,
            isCurrencyRate: false,
          });
        } else if (allData?.settings?.designType === "THERMAL") {
          docDefinition = await SalesPurchaseHalfPortraitPdf({
            pdfData: allData,
            isCurrencyRate: false,
          });
        }

        if (docDefinition) {
          // const pdfDocGenerator = pdfMake.createPdf(docDefinition).open();
          setPdfDocData(docDefinition);
          const pdfDocGenerator = pdfMake.createPdf(docDefinition);

          pdfDocGenerator.getBlob((blob) => {
            const url = URL.createObjectURL(blob);
            setPdfUrl(url);
          });
        } else {
          setPdfDocData(null);
          setPdfUrl(null);
        }
      };
      generatePdf();
    }
  }, [allData]);

  if (loading) {
    return (
      <div className="wrapper">
        <div className="pad pad1"></div>
        <div className="pad pad2"></div>
        <div className="pad pad3"></div>
        <div className="pad pad4"></div>
        <div className="pad pad5"></div>
        <div className="pad pad6"></div>
        <div className="pad pad7"></div>
        <div className="pad pad8"></div>
        <div className="pad pad9"></div>
      </div>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "750px",
        margin: "0 auto",
        border: "1px solid #bedacf",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          borderBottom: "1px solid #bedacf",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "15px 0px 15px 0px",
        }}
      >
        <p
          style={{
            color: "black",
            fontSize: "16px",
            lineHeight: "25px",
            fontWeight: 600,
            textTransform: "capitalize",
            margin: "0px",
          }}
        >
          Sales Invoice
        </p>

        {allData?.company?.logo && allData?.company?.name ? (
          <>
            <div
              style={{
                position: "relative",
                padding: "0px 0px 0px 0px",
                whiteSpace: "wrap",
                overflow: "auto",
              }}
            >
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  padding: "0px 50px 0px 50px",
                  alignItems: "center",
                }}
                id="responsive-container"
              >
                <Image
                  src={`${allData?.company?.logo}`}
                  alt="logo"
                  width={90}
                  height={90}
                  style={{ objectFit: "contain" }}
                  priority
                />
                <p
                  className="company-name-text"
                  style={{
                    color: "black",
                    fontWeight: 600,
                    textTransform: "capitalize",
                    margin: "0px",
                  }}
                >
                  {allData?.company?.name}
                </p>
                <style>{`
  .company-name-text {
    font-size: 18px;
    line-height: 24px;
  }
  @media (min-width: 768px) {
    .company-name-text {
      font-size: 30px;
      line-height: 25px;
    }
  }
`}</style>
              </div>

              <style>{`
    @media (min-width: 768px) {
      #responsive-container {
        flex-direction: row !important;
        justify-content: space-between !important;
        align-items: center !important;
        gap: 20px !important;
      }
      #responsive-container > div {
        justify-content: flex-start !important;
        width: auto !important;
      }
    }
  `}</style>
            </div>
          </>
        ) : allData?.company?.logo ? (
          <div style={{ width: "230px", height: "80px", position: "relative" }}>
            <Image
              src={`${baseUrl}${allData?.company?.logo}`}
              alt="logo"
              fill
              style={{ objectFit: "contain" }}
              priority
            />
          </div>
        ) : (
          <>
            <p
              className="company-name-text"
              style={{
                color: "black",
                fontWeight: 600,
                textTransform: "capitalize",
                margin: "0px",
              }}
            >
              {allData?.company?.name}
            </p>
            <style>{`
  .company-name-text {
    font-size: 18px;
    line-height: 24px;
  }
  @media (min-width: 768px) {
    .company-name-text {
      font-size: 30px;
      line-height: 25px;
    }
  }
`}</style>
          </>
        )}
      </div>

      <div
        style={{ textAlign: "center", padding: "12px", position: "relative" }}
      >
        <div
          style={{
            position: "relative",
            padding: "5px 0px 0px 0px",
            whiteSpace: "nowrap",
            overflow: "auto",
            marginBottom: "10px",
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              padding: "2px",
            }}
            id="responsive-container"
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "start",
                width: "100%",
              }}
            >
              <span
                style={{
                  fontSize: "17px",
                  fontWeight: 600,
                  color: "black",
                  margin: "0px",
                }}
              >
                Order Date :
              </span>
              <span
                style={{
                  fontSize: "15px",
                  paddingTop: "2px",
                  paddingLeft: "10px",
                }}
              >
                {allData?.invoiceDate}
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "start",
                width: "100%",
              }}
            >
              <span
                style={{
                  fontSize: "17px",
                  fontWeight: 600,
                  color: "black",
                  margin: "0px",
                }}
              >
                Invoice Number :
              </span>
              <span
                style={{
                  fontSize: "15px",
                  paddingTop: "2px",
                  paddingLeft: "10px",
                }}
              >
                {allData?.invoiceNo}
              </span>
            </div>
          </div>

          <style>{`
    @media (min-width: 768px) {
      #responsive-container {
        flex-direction: row !important;
        justify-content: space-between !important;
        align-items: center !important;
        gap: 20px !important;
      }
      #responsive-container > div {
        justify-content: flex-start !important;
        width: auto !important;
      }
    }
  `}</style>
        </div>

        {/* Bill To */}
        <div
          style={{
            padding: "15px",
            backgroundColor: "#bedacf",
            border: "1px solid #a2beb3",
            borderRadius: "10px",
            textAlign: "left",
            marginBottom: "10px",
          }}
        >
          <h3
            style={{
              fontSize: "16px",
              margin: "0px",
              color: "black",
              fontWeight: 600,
            }}
          >
            <span>Name:</span> {allData?.billTo?.billingName}
          </h3>
          <h3
            style={{
              fontSize: "16px",
              margin: "0px",
              color: "black",
              fontWeight: 600,
            }}
          >
            Address :
            <span style={{ fontWeight: "normal" }}>
              {PdfAddress({
                address: allData?.billTo?.address,
                city: allData?.billTo?.city,
                state: allData?.billTo?.state,
                pinCode: allData?.billTo?.pinCode,
              })}
            </span>
          </h3>
          <h3
            style={{
              fontSize: "16px",
              margin: "0px",
              color: "black",
              fontWeight: 600,
            }}
          >
            Mobile No :{" "}
            <span style={{ fontWeight: "normal" }}>
              {allData?.billTo?.phoneNumber
                ? allData?.billTo?.phoneNumber
                : "N/A"}
            </span>
          </h3>
          <h3
            style={{
              fontSize: "16px",
              margin: "0px",
              color: "black",
              fontWeight: 600,
            }}
          >
            Email :
            <span style={{ fontWeight: "normal" }}>
              {" "}
              {allData?.billTo?.email ? allData?.billTo?.email : "N/A"}
            </span>
          </h3>
          <h3
            style={{
              fontSize: "16px",
              margin: "0px",
              color: "black",
              fontWeight: 600,
            }}
          >
            GSTIN :
            <span style={{ fontWeight: "normal" }}>
              {" "}
              {allData?.billTo?.gstNumber ? allData?.billTo?.gstNumber : "N/A"}
            </span>
          </h3>
        </div>

        {/* Item */}
        <div style={{ paddingLeft: "0px" }}>
          <span
            style={{
              background: "transparent",
              color: "#1daaaf",
              border: "none",
              padding: 0,
              textAlign: "left",
              display: "flex",
              justifyContent: "start",
              textDecoration: "none",
              paddingLeft: "15px",
              paddingBottom: "7px",
            }}
          >
            Items
          </span>

          <div
            style={{
              position: "relative",
              padding: "10px",
              border: "1px solid #bedacf",
              borderRadius: "10px",
            }}
          >
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "15px",
                  fontFamily: "Poppins, sans-serif",
                  whiteSpace: "nowrap",
                }}
              >
                <thead>
                  <tr>
                    <th
                      style={{
                        textAlign: "left",
                        fontWeight: 600,
                        color: "black",
                      }}
                    ></th>
                    <th
                      style={{
                        textAlign: "left",
                        fontWeight: 600,
                        color: "black",
                      }}
                    ></th>
                    <th
                      style={{
                        textAlign: "left",
                        fontWeight: 600,
                        color: "black",
                      }}
                    ></th>
                    <th
                      style={{
                        textAlign: "left",
                        fontWeight: 600,
                        color: "black",
                      }}
                    ></th>
                    <th
                      style={{
                        textAlign: "right",
                        fontWeight: 600,
                        color: "black",
                      }}
                    ></th>
                  </tr>
                </thead>
                <tbody>
                  {allData?.items?.map((items: any) => (
                    <tr key={items.id}>
                      <td
                        style={{
                          padding: "5px",
                          textAlign: "left",
                          color: "black",
                          fontWeight: "normal",
                          maxWidth: "70px",
                          textOverflow: "ellipsis",
                          overflow: "hidden",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {items?.name}
                      </td>
                      <td
                        style={{
                          padding: "5px",
                          textAlign: "left",
                          color: "black",
                          fontWeight: "normal",
                        }}
                      >
                        {Number(items.qty)} {items?.uom}
                      </td>
                      <td
                        style={{
                          padding: "5px",
                          textAlign: "left",
                          color: "black",
                          fontWeight: "normal",
                        }}
                      >
                        ₹{Number(items.rate)}
                      </td>
                      <td
                        style={{
                          padding: "5px",
                          textAlign: "left",
                          color: "black",
                          fontWeight: "normal",
                        }}
                      >
                        {items.discountType === "FIXED" ? "₹" : ""}
                        {items?.discountType === "FIXED"
                          ? Number(items.discountAmount)
                          : Number(items.discount)}
                        {items?.discountType === "PERCENTAGE" ? "%" : ""}
                      </td>
                      <td
                        style={{
                          padding: "5px",
                          textAlign: "right",
                          color: "black",
                          fontWeight: "normal",
                        }}
                      >
                        ₹{Number(items.total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Tax */}
        <div style={{ padding: "15px" }}>
          <span
            style={{
              background: "transparent",
              color: "#1daaaf",
              border: "none",
              padding: 0,
              textAlign: "left",
              display: "flex",
              justifyContent: "start",
              textDecoration: "none",
            }}
          >
            Tax Summary
          </span>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "3px",
              marginBottom: "5px",
            }}
          >
            <div>Subtotal (Without Tax)</div>
            <div>
              ₹
              {allData?.items?.reduce(
                (acc: number, item: any) => acc + Number(item?.total || 0),
                0,
              ) || 0}
            </div>
          </div>

          {allData?.additionalupper?.length ? (
            <>
              {allData.additionalupper.map((item: any, index: number) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "5px",
                  }}
                >
                  <div>{item?.name}</div>
                  <div>₹{Number(item?.taxableAmount)}</div>
                </div>
              ))}
            </>
          ) : null}

          {Number(allData?.discountAmount) ? (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "5px",
              }}
            >
              <div>Discount</div>
              <div>-₹{Number(allData.discountAmount)}</div>
            </div>
          ) : null}

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "5px",
            }}
          >
            <div>Taxable Amount</div>
            <div>₹{Number(allData.taxableAmount)}</div>
          </div>

          {allData?.billToState !== allData?.company?.state &&
          allData.company?.gstNo ? (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "5px",
              }}
            >
              <div>IGST</div>
              <div>₹{Number(allData.igstAmount || 0)}</div>
            </div>
          ) : (
            <>
              {allData?.comapany?.gstNo && (
                <>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "5px",
                    }}
                  >
                    <div>SGST</div>
                    <div>₹{Number(allData.sgstAmount || 0)}</div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "5px",
                    }}
                  >
                    <div>CGST</div>
                    <div>₹{Number(allData.cgstAmount || 0)}</div>
                  </div>
                </>
              )}
            </>
          )}

          {Number(allData.roundOffAmount) ? (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "5px",
              }}
            >
              <div>RoundOff</div>
              <div>₹{Number(allData.roundOffAmount || 0)}</div>
            </div>
          ) : null}

          {/* <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "5px",
            }}
          >
            <div>Total Amount</div>
            <div>₹{Number(allData.netAmount || 0)}</div>
          </div> */}

          {/* <div
            style={{
              borderTop: "1px solid #cfdfe0",
              display: "flex",
              justifyContent: "space-between",
              paddingTop: "5px",
              marginBottom: "5px",
            }}
          >
            <div>Amount Paid</div>
            <div>₹{Number(allData.netAmount || 0)}</div>
          </div> */}
        </div>

        {/* ------------------Coupon--------------------------- */}
        {/* <div
            style={{
              backgroundColor: "#ecf4f1",
              position: "relative",
              padding: "15px",
              border: "1px solid #d1dcd8",
              borderRadius: "10px",
              marginBottom: "15px",
            }}
          >
            <p
              style={{
                color: "black",
                fontSize: "16px",
                fontWeight: 500,
                margin: "0px",
                marginBottom: "8px",
                textAlign: "left",
              }}
            >
              Earned and Available Coupon
            </p>

            <div
              style={{
                maxWidth: "270px",
                width: "100%",
                backgroundColor: "#cfdfe0",
                border: "1px dashed #909797",
                borderRadius: "5px",
                padding: "10px",
              }}
            >
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "start",
                  marginBottom: "10px",
                }}
              >
                <div
                  style={{
                    maxWidth: "40px",
                    width: "100%",
                    height: "40px",
                    backgroundColor: "white",
                    borderRadius: "50px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Image
                    src={monitor}
                    alt="monitor"
                    style={{ maxWidth: "28px", width: "100%" }}
                  />
                </div>

                <div style={{ position: "relative", marginLeft: "10px" }}>
                  <p
                    style={{
                      fontSize: "15px",
                      color: "black",
                      textTransform: "capitalize",
                      margin: "0px",
                      textAlign: "left",
                    }}
                  >
                    Code:-LVGCP9EN6J
                  </p>
                  <p
                    style={{
                      fontSize: "15px",
                      fontWeight: 500,
                      color: "black",
                      textTransform: "capitalize",
                      margin: "0px",
                      textAlign: "left",
                    }}
                  >
                    Expiry 10 Dec 2025
                  </p>
                </div>
              </div>

              <p
                style={{
                  color: "black",
                  fontSize: "14px",
                  lineHeight: "24px",
                  fontWeight: 400,
                  margin: "0px",
                  textAlign: "left",
                }}
              >
                Rs.500 OFF on min shopping of ₹2499(Valid on fresh articles)
              </p>
            </div>
          </div> */}

        <div
          style={{
            backgroundColor: "#cfdfe0",
            position: "relative",
            padding: "15px",
            border: "1px solid #cfdfe0",
            borderRadius: "10px",
            marginBottom: "15px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div style={{ position: "relative" }}>
              <p
                style={{
                  color: "black",
                  fontWeight: "normal",
                  fontSize: "17px",
                  textAlign: "center",
                  textTransform: "capitalize",
                }}
              >
                Total amount
              </p>
            </div>
            <div
              style={{
                color: "black",
                fontWeight: 600,
                fontSize: "17px",
                textAlign: "center",
              }}
            >
              ₹{Number(allData.netAmount || 0)}
            </div>
          </div>
        </div>
        <div
          style={{
            backgroundColor: "#E5FFF0",
            position: "relative",
            padding: "15px",
            border: "1px solid #cfdfe0",
            borderRadius: "10px",
            marginBottom: "15px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div style={{ position: "relative" }}>
              <p
                style={{
                  color: "black",
                  fontWeight: "normal",
                  // fontSize: "17px",
                  textAlign: "center",
                  textTransform: "capitalize",
                }}
              >
                Download Invoice
              </p>
            </div>
            <div style={{ position: "relative" }}>
              <Image
                src={download}
                alt="download"
                style={{
                  maxWidth: "25px",
                  height: "25px",
                  width: "100%",
                  cursor: "pointer",
                }}
                onClick={() => {
                  downloadPdf(
                    pdfDocData as TDocumentDefinitions,
                    allData?.invoiceNo || "",
                    allData?.invoiceDate || "",
                  );
                }}
              />
            </div>
          </div>
        </div>

        {/* Return Policy */}
        {/* <div style={{ position: "relative", padding: "15px" }}>
            <h4
              style={{
                fontSize: "18px",
                fontWeight: 500,
                margin: "0px",
                marginBottom: "10px",
                textTransform: "capitalize",
                color: "black",
                textAlign: "left",
              }}
            >
              Return Policy
            </h4>

            <div
              style={{
                fontSize: "14px",
                marginBottom: "7px",
                textAlign: "left",
              }}
            >
              Not entirely satisfied with your purchase?
            </div>

            <div
              style={{
                fontSize: "14px",
                marginBottom: "7px",
                textAlign: "left",
              }}
            >
              Just ask for an exchange across any Westside store!
            </div>

            <div
              style={{
                fontSize: "14px",
                marginBottom: "7px",
                textAlign: "left",
              }}
            >
              All exchanges/returns can be made within 30 days from the date of
              the invoice.
            </div>

            <ul
              style={{
                margin: "0px",
                padding: "0px",
                listStylePosition: "inside",
                textAlign: "start",
              }}
            >
              <li style={{ fontSize: "14px", marginBottom: "7px" }}>
                If you have an invoice, we will give you an exchange or a credit
                note.
              </li>
              <li style={{ fontSize: "14px", marginBottom: "7px" }}>
                If you do not have an invoice, exchange/ return will not be
                accepted.
              </li>
              <li style={{ fontSize: "14px", marginBottom: "7px" }}>
                We do not provide an exchange/return on Innerwear, Cosmetics,
                Accessories & Jewellery including POME.
              </li>
              <li style={{ fontSize: "14px", marginBottom: "7px" }}>
                Discount includes a reduction in the applicable GST rate.
              </li>
              <li style={{ fontSize: "14px", marginBottom: "7px" }}>
                Download the App to view your invoice and show it at store for
                exchange/return.
              </li>
            </ul>
          </div> */}

        {/* download app */}
        {/* <div
            style={{
              position: "relative",
              padding: "15px",
              textAlign: "center",
            }}
          >
            <h6
              style={{
                margin: "0px",
                fontSize: "15px",
                fontWeight: 500,
                marginBottom: "10px",
              }}
            >
              Download Our App
            </h6>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <a href="#" target="_blank" rel="noreferrer">
                <Image
                  src={appStoreIcon}
                  alt="app-store"
                  style={{ maxWidth: "140px", marginRight: "10px" }}
                />
              </a>
              <a href="#" target="_blank" rel="noreferrer">
                <Image
                  src={googlePlay}
                  alt="google-play"
                  style={{ maxWidth: "140px" }}
                />
              </a>
            </div>
          </div> */}

        {/* Powered by */}
        {/* <div
          style={{
            padding: "15px",
            textAlign: "center",
            backgroundColor: "#f4f8f6",
            border: "1px solid #e2e9e6",
          }}
        >
          <h6
            style={{
              margin: "0px",
              fontSize: "15px",
              fontWeight: 500,
              marginBottom: "15px",
            }}
          >
            Digital payment powered by
          </h6>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <Image src={gPay} alt="g-pay" style={{ maxWidth: "100px" }} />
          </div>
        </div> */}
        {/* Footer */}
        <div
          style={{
            padding: "5px",
            backgroundColor: "#bedacf",
            border: "1px solid #cfdfe0",
            borderRadius: "10px",
          }}
        >
          <div style={{ marginLeft: "1px" }}>
            <h2 style={{ margin: 0 }}>Thank you!</h2>
            <p>
              Clean books. Clear insights. Powered by{" "}
              <span style={{ fontWeight: 600, color: "#105f62" }}>
                CHAPTER.1
              </span>
            </p>
            <div style={{ fontWeight: 600, color: "#105f62" }}>
              This is a system-generated receipt.
            </div>
          </div>
        </div>
        {/* 
        <div style={{ padding: "15px" }}>
          <p>This is a system generated receipt</p>
          <div style={{ display: "flex", justifyContent: "center" }}>
            powered by: <span style={{ fontWeight: 600, color: "#105f62" }}>CHAPTER.1</span>
            
          </div>
        </div> */}
      </div>
    </div>
  );
};
export default Page;
