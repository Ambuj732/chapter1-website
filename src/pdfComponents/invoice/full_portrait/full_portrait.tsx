import { roundToTwo } from "@/lib/calculations/AmountTable";
import { numberToCurrencyWords } from "@/lib/currencyConverter";
import {
  addEmptyItemDataArray,
  calcOtherAddressDetails,
  calcOtherCalcCount,
} from "@/lib/settingUtils";
import {
  calculateLines,
  configurePdfMakeFonts,
  EInvoicePdfTable,
  InvoicePdfCustomStyle,
  InvoicePdfDefaultStyle,
  InvoicePdfFooter,
  InvoicePdfInformation,
  NewInvoiceTermsAndSign,
  PdfAddress,
  TrimTextWithLength
} from "@/pdfComponents/invoiceUtils";
import { CurrencyData } from "@/static_data/Statics";
import { CountryCode } from "@/type/interfaces";
import { Content, TDocumentDefinitions } from "pdfmake/interfaces";

export const SalesPurchaseFullPortraitPdf = async ({
  pdfData,
  isCurrencyRate = false,
}: {
  pdfData: any;
  isCurrencyRate: boolean;
}) => {
  configurePdfMakeFonts();
  const setting = pdfData?.settings;
  const isDueAmount = setting?.isDueAmount;
  const company = pdfData?.company;
  const isInvoiceTitle = setting?.isInvoiceTitle;
  const isTax = setting?.isTax;
  const isLogo = setting?.isLogo;
  const isTaxTable = setting?.isTaxTable;
  const isPdfType = false // setting?.isPdfType;
  const isTerm = setting?.isTerm;
  const isSign = setting?.isSign;
  const isQrCode = setting?.isQrCode;
  const isMsMe = setting?.isMsMe;
  const qrCodeString = setting?.qrCodeString;
  const invoiceCopyCount = setting?.invoiceCopyCount;
  const isTransport = pdfData?.isTransporter;
  const isIgst = pdfData.billTo.state !== company.state;
  const currencyRate = isCurrencyRate ? pdfData?.currencyRate || 1 : 1;
  const currencyCode = isCurrencyRate
    ? "IN"
    : CurrencyData?.find((i) => i.value === pdfData?.currencyCode)
        ?.countryCode || "IN";
  const netAmountInWord = numberToCurrencyWords(
    isCurrencyRate
      ? (pdfData?.netAmount || 0) * Number(currencyRate)
      : pdfData?.netAmount || 0,
    currencyCode as CountryCode
  );
  const billToName = [
    "PURCHASE_ORDER",
    "PURCHASE_INVOICE",
    "PURCHASE_RETURN",
    "RECEIPT_NOTE",
    "IMPORT_INVOICE",
  ].includes(setting?.invoiceType)
    ? "Bill From :"
    : "Bill To :";
  const shipToName = [
    "PURCHASE_ORDER",
    "PURCHASE_INVOICE",
    "PURCHASE_RETURN",
    "RECEIPT_NOTE",
    "IMPORT_INVOICE",
  ].includes(setting?.invoiceType)
    ? "Ship From :"
    : "Ship To :";
  const isAcc = ["ACCOUNT", "IMPEXP_ACC"].includes(pdfData?.invoiceType);
  const isImportExport =
    pdfData?.Estimation == "Export Sales Invoice" ||
    pdfData?.Estimation == "Import Purchase Invoice"
      ? true
      : false;
  const iGSTTotal = Number(pdfData?.igstAmount) || 0;
  const cGSTTotal = Number(pdfData?.cgstAmount) || 0;
  const sGSTTotal = Number(pdfData?.sgstAmount) || 0;
  const cessTotal = Number(pdfData?.cessAmount) || 0;
  const tcsAmount = Number(pdfData?.tcsAmount) || 0;
  const tdsAmount = Number(pdfData?.tdsAmount) || 0;
  const roundOffAmount =
    roundToTwo(Number(pdfData?.roundOffAmount) * Number(currencyRate)) || 0;
  const eWayBillNo = pdfData?.ewayBillNo ?? "";
  const eWayBillDate = pdfData?.ewayBillDate ?? "";
  const eInvoiceData = pdfData?.eInvoiceData;

  let tempItemTaxArray: any = [];
  let tempAdditionalItemTaxArray: any = [];

  let tempItemWithoutTaxArray: any = [];
  let tempAdditionalItemWithoutTaxArray: any = [];

  let tempAccItemTaxArray: any = [];
  let tempAccAdditionalItemTaxArray: any = [];

  let tempAccItemWithoutTaxArray: any = [];
  let tempAccAdditionalItemWithoutTaxArray: any = [];

  let tempTaxableAmount = 0,
    tempAdditionalTaxableAmount = 0,
    tempTaxTotal = 0,
    tempAddTaxTotal = 0;

  let tempCSGstHSNArray: any = [],
    tempIGstHSNArray: any = [];

  let tempHsnCgstTotal = 0,
    tempHsnSgstTotal = 0,
    tempHsnIgstTotal = 0,
    tempHsnTaxableTotal = 0,
    tempHsnTotal = 0;

  let transportDataArray: any = [];
  let pdfLines = 0;

  if (isDueAmount) {
    pdfLines = pdfLines + 1;
  }

  // invoice pdf title set
  const getInvColumnData = (copyIndex: number) => {
    const colData = [
      {
        text: copyIndex === 1 ? "√" : "",
        alignment: "center",
      },
      { text: "Original", border: [] },
    ];
    let widths = ["90%", "10%"];
    let colWidths = ["19.5%", "80.5%"];
    switch (invoiceCopyCount) {
      case 1:
        break;

      case 2:
        colData.push(
          {
            text: copyIndex === 2 ? "√" : "",
            alignment: "center",
          },
          { text: "Duplicate", border: [] }
        );
        widths = ["80%", "20%"];
        colWidths = ["9.75%", "40.25%", "9.75%", "40.25%"];
        break;

      case 3:
        colData.push(
          {
            text: copyIndex === 2 ? "√" : "",
            alignment: "center",
          },
          { text: "Duplicate", border: [] },
          {
            text: copyIndex === 3 ? "√" : "",
            alignment: "center",
          },
          { text: "Triplicate", border: [] }
        );
        widths = ["70%", "30%"];
        colWidths = ["6.5%", "26.5%", "6.5%", "26.5%", "6.5%", "27.5%"];
        break;

      default:
        throw new Error("Invalid option selected.");
    }
    return { colData, widths, colWidths };
  };

  // invoice pdf title set
  const createInvoiceTitleArray: any = (copyIndex: number) => {
    const { colData, widths, colWidths } = getInvColumnData(copyIndex);
    if (isInvoiceTitle && isPdfType) {
      pdfLines = pdfLines + 1;
      return [
        {
          style: "bigger",
          table: {
            widths: ["100%"],
            body: [
              [
                {
                  table: {
                    widths: widths,
                    body: [
                      [
                        {
                          text: setting?.invoiceTitle,
                          border: [],
                          style: "bigger",
                          bold: true,
                        },
                        {
                          fontSize: 14,
                          border: [],
                          margin: [0, 4, 0, 0],
                          table: {
                            widths: colWidths,
                            body: [colData],
                          },
                        },
                      ],
                    ],
                  },
                },
              ],
            ],
          },
          pageBreak: copyIndex > 1 ? "before" : undefined,
        },
      ];
    }
    if (!isInvoiceTitle && isPdfType) {
      pdfLines = pdfLines + 1;
      return [
        {
          style: "bigger",
          table: {
            widths: ["100%"],
            body: [
              [
                {
                  table: {
                    widths: widths,
                    body: [
                      [
                        {
                          text: "",
                          border: [],
                          style: "bigger",
                          bold: true,
                        },
                        {
                          fontSize: 14,
                          border: [],
                          margin: [0, 4, 0, 0],
                          table: {
                            widths: colWidths,
                            body: [colData],
                          },
                        },
                      ],
                    ],
                  },
                },
              ],
            ],
          },
          pageBreak: copyIndex > 1 ? "before" : undefined,
        },
      ];
    }
    if (isInvoiceTitle && !isPdfType) {
      pdfLines = pdfLines + 1;
      return [
        {
          style: "bigger",
          table: {
            widths: ["100%"],
            body: [
              [
                {
                  text: setting?.invoiceTitle,
                  style: "bigger",
                  bold: true,
                  alignment: "center",
                },
              ],
            ],
          },
          pageBreak: copyIndex > 1 ? "before" : undefined,
        },
      ];
    }
    if (!isInvoiceTitle && !isPdfType) {
      return [{}];
    }
  };

  let companyDetailsArray: any = [];
  let eInvoiceTableData: any = [];
  if (eInvoiceData) {
    pdfLines = pdfLines + 5;
    eInvoiceTableData = await EInvoicePdfTable({
      eInvoiceData: eInvoiceData,
    });
  }

  if (isLogo && isQrCode) {
    pdfLines = pdfLines + 7;
    companyDetailsArray = [
      {
        style: "bigger",
        table: {
          widths: ["12%", "38%", "38%", "12%"],
          body: [
            [
              {
                image: pdfData?.company?.logo || "logo",
                height: 150,
                width: 150,
                alignment: "center",
                rowSpan: 5,
              },
              {
                text: TrimTextWithLength(pdfData?.company?.printName, 70),
                colSpan: 2,
                alignment: "center",
                bold: true,
                border: [true, true, true, false],
              },
              {},
              {
                qr: `upi://pay?pa=${qrCodeString}&am=${
                  Number(pdfData?.netAmount) * Number(currencyRate)
                }&cu=INR`,
                rowSpan: 5,

                fit: 140,
                alignment: "center",
                padding: 4,
              },
            ],
            [
              {},
              {
                text: TrimTextWithLength(
                  PdfAddress({
                    address: pdfData?.company?.address
                      ? pdfData?.company?.address?.replace(/\n/g, " ")
                      : "",
                    city: pdfData?.company?.city ? pdfData?.company?.city : "",
                    state: pdfData?.company?.state
                      ? pdfData?.company?.state
                      : "",
                    pinCode: pdfData?.company?.pincode
                      ? pdfData?.company?.pincode
                      : "",
                  }),
                  230
                ),
                colSpan: 2,
                alignment: "center",
                style: "smaller",
                border: [true, false, true, false],
              },
              {},
              {},
            ],
            [
              {},
              ...(pdfData?.company?.email
                ? [
                    {
                      text: `Email Id: ${
                        pdfData?.company?.email ? pdfData?.company?.email : "-"
                      }`,
                      alignment: "right",
                      style: "smaller",
                      border: [true, false, false, false],
                      margin: [4, 0, 4, 0],
                    },
                  ]
                : [{ text: "", border: [true, false, false, false] }]),
              ...(pdfData?.company?.phoneNumber ||
              pdfData?.company?.AltPhoneNumber
                ? [
                    {
                      text: `Mobile No: ${
                        pdfData?.company?.phoneNumber
                          ? pdfData?.company?.phoneNumber
                          : pdfData?.company?.AltPhoneNumber
                          ? pdfData?.company?.AltPhoneNumber
                          : "-"
                      }`,
                      alignment: "left",
                      style: "smaller",
                      border: [false, false, true, false],
                      margin: [4, 0, 4, 0],
                    },
                  ]
                : [{ text: "", border: [false, false, true, false] }]),
              {},
            ],
            [
              {},
              ...(pdfData?.company?.msme && isMsMe
                ? [
                    {
                      text: [
                        "MSME No : ",
                        {
                          text: pdfData?.company?.msme
                            ? pdfData?.company?.msme
                            : "-",
                          bold: true,
                        },
                      ],
                      alignment: "right",
                      style: "smaller",
                      border: [true, false, false, false],
                      margin: [4, 0, 4, 0],
                      colSpan: 2,
                    },
                  ]
                : [
                    {
                      text: "",
                      border: [true, false, false, false],
                      colSpan: 2,
                    },
                  ]),
              {},
              {},
            ],
            [
              {},
              ...(pdfData?.company?.gstNo
                ? [
                    {
                      text: [
                        "GSTIN: ",
                        {
                          text: pdfData?.company?.gstNo
                            ? pdfData?.company?.gstNo
                            : "-",
                          bold: true,
                        },
                      ],
                      alignment: "left",
                      style: "smaller",
                      border: [true, false, false, true],
                      margin: [4, 0, 4, 0],
                    },
                  ]
                : [{ text: "", border: [true, false, false, true] }]),
              ...(pdfData?.company?.pancard
                ? [
                    {
                      text: [
                        "Pan: ",
                        {
                          text: pdfData?.company?.pancard
                            ? pdfData?.company?.pancard
                            : "-",
                          bold: true,
                        },
                      ],
                      alignment: "right",
                      style: "smaller",
                      border: [false, false, true, true],
                      margin: [4, 0, 4, 0],
                    },
                  ]
                : [{ text: "", border: [false, false, true, true] }]),
              {},
            ],
          ],
        },
      },
    ];
  }
  // -----if logo only
  if (isLogo && !isQrCode) {
    pdfLines = pdfLines + 7;
    companyDetailsArray = [
      {
        style: "bigger",
        table: {
          widths: ["12%", "44%", "44%"],
          body: [
            [
              {
                image: pdfData?.company?.logo || "logo",
                height: 150,
                width: 150,
                alignment: "center",
                rowSpan: 5,
              },
              {
                text: TrimTextWithLength(pdfData?.company?.printName, 75),
                colSpan: 2,
                alignment: "center",
                bold: true,
                border: [true, true, true, false],
              },
              {},
            ],
            [
              {},
              {
                text: TrimTextWithLength(
                  PdfAddress({
                    address: pdfData?.company?.address
                      ? pdfData?.company?.address?.replace(/\n/g, " ")
                      : "",
                    city: pdfData?.company?.city ? pdfData?.company?.city : "",
                    state: pdfData?.company?.state
                      ? pdfData?.company?.state
                      : "",
                    pinCode: pdfData?.company?.pincode
                      ? pdfData?.company?.pincode
                      : "",
                  }),
                  295
                ),
                colSpan: 2,
                alignment: "center",
                style: "smaller",
                border: [true, false, true, false],
              },
              {},
            ],
            [
              {},
              ...(pdfData?.company?.email
                ? [
                    {
                      text: `Email Id: ${
                        pdfData?.company?.email ? pdfData?.company?.email : "-"
                      }`,
                      alignment: "right",
                      style: "smaller",
                      border: [true, false, false, false],
                      margin: [4, 0, 4, 0],
                    },
                  ]
                : [{ text: "", border: [true, false, false, false] }]),
              ...(pdfData?.company?.phoneNumber ||
              pdfData?.company?.AltPhoneNumber
                ? [
                    {
                      text: `Mobile No: ${
                        pdfData?.company?.phoneNumber
                          ? pdfData?.company?.phoneNumber
                          : pdfData?.company?.AltPhoneNumber
                          ? pdfData?.company?.AltPhoneNumber
                          : "-"
                      }`,
                      alignment: "left",
                      style: "smaller",
                      border: [false, false, true, false],
                      margin: [4, 0, 4, 0],
                    },
                  ]
                : [{ text: "", border: [false, false, true, false] }]),
            ],
            [
              {},
              ...(pdfData?.company?.msme && isMsMe
                ? [
                    {
                      text: [
                        "MSME No : ",
                        {
                          text: pdfData?.company?.msme
                            ? pdfData?.company?.msme
                            : "-",
                          bold: true,
                        },
                      ],
                      alignment: "right",
                      style: "smaller",
                      border: [true, false, true, false],
                      margin: [4, 0, 4, 0],
                      colSpan: 2,
                    },
                  ]
                : [
                    {
                      text: "",
                      border: [true, false, true, false],
                      colSpan: 2,
                    },
                  ]),
              {},
            ],
            [
              {},
              ...(pdfData?.company?.gstNo
                ? [
                    {
                      text: [
                        "GSTIN: ",
                        {
                          text: pdfData?.company?.gstNo
                            ? pdfData?.company?.gstNo
                            : "-",
                          bold: true,
                        },
                      ],
                      alignment: "left",
                      style: "smaller",
                      border: [true, false, false, true],
                      margin: [4, 0, 4, 0],
                    },
                  ]
                : [{ text: "", border: [true, false, false, true] }]),
              ...(pdfData?.company?.pancard
                ? [
                    {
                      text: [
                        "Pan: ",
                        {
                          text: pdfData?.company?.pancard
                            ? pdfData?.company?.pancard
                            : "-",
                          bold: true,
                        },
                      ],
                      alignment: "right",
                      style: "smaller",
                      border: [false, false, true, true],
                      margin: [4, 0, 4, 0],
                    },
                  ]
                : [{ text: "", border: [false, false, true, true] }]),
            ],
          ],
        },
      },
    ];
  }
  // -----if qr only
  if (!isLogo && isQrCode) {
    pdfLines = pdfLines + 7;
    companyDetailsArray = [
      {
        style: "bigger",
        table: {
          widths: ["44%", "44%", "12%"],
          body: [
            [
              {
                text: TrimTextWithLength(pdfData?.company?.printName, 75),
                colSpan: 2,
                alignment: "center",
                bold: true,
                border: [true, true, true, false],
              },
              {},
              {
                qr: `upi://pay?pa=${qrCodeString}&am=${
                  Number(pdfData?.netAmount) * Number(currencyRate)
                }&cu=INR`,
                rowSpan: 5,

                fit: 140,
                alignment: "center",
                padding: 4,
              },
            ],
            [
              {
                text: TrimTextWithLength(
                  PdfAddress({
                    address: pdfData?.company?.address
                      ? pdfData?.company?.address?.replace(/\n/g, " ")
                      : "",
                    city: pdfData?.company?.city ? pdfData?.company?.city : "",
                    state: pdfData?.company?.state
                      ? pdfData?.company?.state
                      : "",
                    pinCode: pdfData?.company?.pincode
                      ? pdfData?.company?.pincode
                      : "",
                  }),
                  295
                ),
                colSpan: 2,
                alignment: "center",
                style: "smaller",
                border: [true, false, true, false],
              },
              {},
              {},
            ],
            [
              ...(pdfData?.company?.email
                ? [
                    {
                      text: `Email Id: ${
                        pdfData?.company?.email ? pdfData?.company?.email : "-"
                      }`,
                      alignment: "right",
                      style: "smaller",
                      border: [true, false, false, false],
                      margin: [4, 0, 4, 0],
                    },
                  ]
                : [{ text: "", border: [true, false, false, false] }]),
              ...(pdfData?.company?.phoneNumber ||
              pdfData?.company?.AltPhoneNumber
                ? [
                    {
                      text: `Mobile No: ${
                        pdfData?.company?.phoneNumber
                          ? pdfData?.company?.phoneNumber
                          : pdfData?.company?.AltPhoneNumber
                          ? pdfData?.company?.AltPhoneNumber
                          : "-"
                      }`,
                      alignment: "left",
                      style: "smaller",
                      border: [false, false, true, false],
                      margin: [4, 0, 4, 0],
                    },
                  ]
                : [{ text: "", border: [false, false, true, false] }]),
              {},
            ],
            [
              ...(pdfData?.company?.msme && isMsMe
                ? [
                    {
                      text: [
                        "MSME No : ",
                        {
                          text: pdfData?.company?.msme
                            ? pdfData?.company?.msme
                            : "-",
                          bold: true,
                        },
                      ],
                      alignment: "right",
                      style: "smaller",
                      border: [true, false, false, false],
                      margin: [4, 0, 4, 0],
                      colSpan: 2,
                    },
                  ]
                : [
                    {
                      text: "",
                      border: [true, false, false, false],
                      colSpan: 2,
                    },
                  ]),
              {},
              {},
            ],
            [
              ...(pdfData?.company?.gstNo
                ? [
                    {
                      text: [
                        "GSTIN: ",
                        {
                          text: pdfData?.company?.gstNo
                            ? pdfData?.company?.gstNo
                            : "-",
                          bold: true,
                        },
                      ],
                      alignment: "left",
                      style: "smaller",
                      border: [true, false, false, true],
                      margin: [4, 0, 4, 0],
                    },
                  ]
                : [{ text: "", border: [true, false, false, true] }]),
              ...(pdfData?.company?.pancard
                ? [
                    {
                      text: [
                        "Pan: ",
                        {
                          text: pdfData?.company?.pancard
                            ? pdfData?.company?.pancard
                            : "-",
                          bold: true,
                        },
                      ],
                      alignment: "right",
                      style: "smaller",
                      border: [false, false, true, true],
                      margin: [4, 0, 4, 0],
                    },
                  ]
                : [{ text: "", border: [false, false, true, true] }]),
              {},
            ],
          ],
        },
      },
    ];
  }
  // -----if logo and qr both not available
  if (!isLogo && !isQrCode) {
    const companyLineCount = 2;
    const addressLineCount = calculateLines(
      TrimTextWithLength(
        PdfAddress({
          address: pdfData?.company?.address
            ? pdfData?.company?.address?.replace(/\n/g, " ")
            : "",
          city: pdfData?.company?.city ? pdfData?.company?.city : "",
          state: pdfData?.company?.state ? pdfData?.company?.state : "",
          pinCode: pdfData?.company?.pincode ? pdfData?.company?.pincode : "",
        }),
        330
      ),
      174
    );
    const emailPhoneCount =
      pdfData?.company?.email ||
      pdfData?.company?.phoneNumber ||
      pdfData?.company?.AltPhoneNumber
        ? 1
        : 0;
    const GstCount =
      pdfData?.company?.gstNo || pdfData?.company?.pancard ? 1 : 0;
    const msMeCount = pdfData?.company?.msme && isMsMe ? 1 : 0;
    const totalSums =
      companyLineCount +
      addressLineCount +
      emailPhoneCount +
      GstCount +
      msMeCount;
    pdfLines = pdfLines + totalSums;
    companyDetailsArray = [
      {
        style: "bigger",
        table: {
          widths: ["50%", "50%"],
          body: [
            [
              {
                text: TrimTextWithLength(pdfData?.company?.printName, 85),
                colSpan: 2,
                alignment: "center",
                bold: true,
                border: [true, true, true, false],
              },
              {},
            ],
            [
              {
                text: TrimTextWithLength(
                  PdfAddress({
                    address: pdfData?.company?.address
                      ? pdfData?.company?.address?.replace(/\n/g, " ")
                      : "",
                    city: pdfData?.company?.city ? pdfData?.company?.city : "",
                    state: pdfData?.company?.state
                      ? pdfData?.company?.state
                      : "",
                    pinCode: pdfData?.company?.pincode
                      ? pdfData?.company?.pincode
                      : "",
                  }),
                  330
                ),
                colSpan: 2,
                alignment: "center",
                style: "smaller",
                border: [true, false, true, false],
              },
              {},
            ],
            [
              ...(pdfData?.company?.email
                ? [
                    {
                      text: `Email Id: ${
                        pdfData?.company?.email ? pdfData?.company?.email : "-"
                      }`,
                      alignment: "right",
                      style: "smaller",
                      border: [true, false, false, false],
                      margin: [4, 0, 4, 0],
                    },
                  ]
                : [{ text: "", border: [true, false, false, false] }]),
              ...(pdfData?.company?.phoneNumber ||
              pdfData?.company?.AltPhoneNumber
                ? [
                    {
                      text: `Mobile No: ${
                        pdfData?.company?.phoneNumber
                          ? pdfData?.company?.phoneNumber
                          : pdfData?.company?.AltPhoneNumber
                          ? pdfData?.company?.AltPhoneNumber
                          : "-"
                      }`,
                      alignment: "left",
                      style: "smaller",
                      border: [false, false, true, false],
                      margin: [4, 0, 4, 0],
                    },
                  ]
                : [{ text: "", border: [false, false, true, false] }]),
            ],
            [
              ...(pdfData?.company?.msme && isMsMe
                ? [
                    {
                      text: [
                        "MSME No : ",
                        {
                          text: pdfData?.company?.msme
                            ? pdfData?.company?.msme
                            : "-",
                          bold: true,
                        },
                      ],
                      alignment: "right",
                      style: "smaller",
                      border: [true, false, true, false],
                      margin: [4, 0, 4, 0],
                      colSpan: 2,
                    },
                  ]
                : [
                    {
                      text: "",
                      border: [true, false, true, false],
                      colSpan: 2,
                    },
                  ]),
              {},
            ],
            [
              ...(pdfData?.company?.gstNo
                ? [
                    {
                      text: [
                        "GSTIN: ",
                        {
                          text: pdfData?.company?.gstNo
                            ? pdfData?.company?.gstNo
                            : "-",
                          bold: true,
                        },
                      ],
                      alignment: "left",
                      style: "smaller",
                      border: [true, false, false, true],
                      margin: [4, 0, 4, 0],
                    },
                  ]
                : [{ text: "", border: [true, false, false, true] }]),
              ...(pdfData?.company?.pancard
                ? [
                    {
                      text: [
                        "Pan: ",
                        {
                          text: pdfData?.company?.pancard
                            ? pdfData?.company?.pancard
                            : "-",
                          bold: true,
                        },
                      ],
                      alignment: "right",
                      style: "smaller",
                      border: [false, false, true, true],
                      margin: [4, 0, 4, 0],
                    },
                  ]
                : [{ text: "", border: [false, false, true, true] }]),
            ],
          ],
        },
      },
    ];
  }

  // table items data set
  pdfData?.items?.forEach((item: any, index: any) => {
    //  \n for next line
    const isItemRemark = item?.remark && setting?.isRemark;
    const itemWithTax =
      !isAcc && isTax
        ? calculateLines(TrimTextWithLength(item?.remark, 118), 59)
        : 0;
    const itemWithoutTax =
      !isAcc && !isTax
        ? calculateLines(TrimTextWithLength(item?.remark, 134), 67)
        : 0;
    const accItemWithTax =
      isAcc && isTax
        ? calculateLines(TrimTextWithLength(item?.remark, 190), 95)
        : 0;
    const accItemWithoutTax =
      isAcc && !isTax
        ? calculateLines(TrimTextWithLength(item?.remark, 220), 110)
        : 0;
    const itemNameRowCount = 1;
    const remarkRowCount = isItemRemark
      ? itemWithTax + itemWithoutTax + accItemWithTax + accItemWithoutTax
      : 0;
    const totalItemRow = itemNameRowCount + remarkRowCount;
    const isAltUom = item?.altUom ? item.uom !== item?.altUom : false;
    pdfLines = pdfLines + totalItemRow;
    const itemTaxArray = [
      {
        text: index + 1,
        alignment: "center",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: [
          { text: TrimTextWithLength(item?.name, 60), bold: true },
          {
            text: `${
              isItemRemark ? "\n" + TrimTextWithLength(item?.remark, 118) : ""
            }`,
          },
        ],
        margin: [4, 0, 4, 0],
        border: [true, false, true, false],
      },
      {
        text: item?.hsn,
        alignment: "right",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: isAltUom ? item?.altQty : item?.qty,
        alignment: "right",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: isAltUom ? item?.altUom : item.uom,
        alignment: "center",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(parseFloat(item?.rate || 0) * Number(currencyRate)),
        alignment: "right",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: `${item?.igst} %`,
        alignment: "right",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: `${
          item?.discountType === "PERCENTAGE"
            ? parseFloat(item?.discount) > 0
              ? roundToTwo(parseFloat(item?.discount)) + " %"
              : ""
            : parseFloat(item?.discountAmount) > 0
            ? roundToTwo(
                parseFloat(item?.discountAmount) * Number(currencyRate)
              )
            : ""
        }`,
        alignment: "right",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: roundToTwo((item?.total || 0) * Number(currencyRate)),
        alignment: "right",
        bold: true,
        border: [true, false, true, false],
      },
    ];
    const itemWithoutTaxArray = [
      {
        text: index + 1,
        alignment: "center",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: [
          { text: TrimTextWithLength(item?.name, 70), bold: true },
          {
            text: `${
              isItemRemark ? "\n" + TrimTextWithLength(item?.remark, 135) : ""
            }`,
          },
        ],
        margin: [4, 0, 4, 0],
        border: [true, false, true, false],
      },
      {
        text: item?.hsn,
        alignment: "right",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: isAltUom ? item?.altQty : item?.qty,
        alignment: "right",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: isAltUom ? item?.altUom : item.uom,
        alignment: "center",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(parseFloat(item?.rate || 0) * Number(currencyRate)),
        alignment: "right",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: `${
          item?.discountType === "PERCENTAGE"
            ? parseFloat(item?.discount) > 0
              ? roundToTwo(parseFloat(item?.discount)) + " %"
              : ""
            : parseFloat(item?.discountAmount) > 0
            ? roundToTwo(
                parseFloat(item?.discountAmount) * Number(currencyRate)
              )
            : ""
        }`,
        alignment: "right",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: roundToTwo((item?.total || 0) * Number(currencyRate)),
        alignment: "right",
        bold: true,
        border: [true, false, true, false],
      },
    ];
    const accItemTaxArray = [
      {
        text: index + 1,
        alignment: "center",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: [
          { text: TrimTextWithLength(item?.name, 60), bold: true },
          {
            text: `${
              isItemRemark ? "\n" + TrimTextWithLength(item?.remark, 118) : ""
            }`,
          },
        ],
        margin: [4, 0, 4, 0],
        border: [true, false, true, false],
      },
      {
        text: item?.hsn,
        alignment: "right",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(parseFloat(item?.rate || 0) * Number(currencyRate)),
        alignment: "right",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: `${item?.igst} %`,
        alignment: "right",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: roundToTwo((item?.total || 0) * Number(currencyRate)),
        alignment: "right",
        bold: true,
        border: [true, false, true, false],
      },
    ];
    const accItemWithoutTaxArray = [
      {
        text: index + 1,
        alignment: "center",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: [
          { text: TrimTextWithLength(item?.name, 70), bold: true },
          {
            text: `${
              isItemRemark ? "\n" + TrimTextWithLength(item?.remark, 135) : ""
            }`,
          },
        ],
        margin: [4, 0, 4, 0],
        border: [true, false, true, false],
      },
      {
        text: item?.hsn,
        alignment: "right",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(parseFloat(item?.rate || 0) * Number(currencyRate)),
        alignment: "right",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: roundToTwo((item?.total || 0) * Number(currencyRate)),
        alignment: "right",
        bold: true,
        border: [true, false, true, false],
      },
    ];

    tempItemTaxArray.push(itemTaxArray);
    tempItemWithoutTaxArray.push(itemWithoutTaxArray);

    tempAccItemTaxArray.push(accItemTaxArray);
    tempAccItemWithoutTaxArray.push(accItemWithoutTaxArray);

    tempTaxableAmount += parseFloat(item?.total || 0);
    tempTaxTotal +=
      parseFloat(item?.total || 0) + parseFloat(item?.igstAmount || 0);
  });

  // table additional items data set
  pdfData?.additionalupper?.forEach((item: any) => {
    pdfLines = pdfLines + 1;
    const additionalItemTaxDataArray = [
      { text: "", border: [true, false, true, false] },
      {
        text: `Add : ${TrimTextWithLength(item?.name, 40)} ${
          item?.rateType == "FIXED" ? "" : "(" + item?.rate + "%" + ")"
        }`,
        border: [true, false, true, false],
        alignment: "right",
        bold: true,
      },
      { text: "", border: [true, false, true, false] },
      { text: "", border: [true, false, true, false] },
      { text: "", border: [true, false, true, false] },
      { text: "", border: [true, false, true, false] },
      {
        text: roundToTwo(
          parseFloat(item?.igstAmount || 0) * Number(currencyRate)
        ),
        border: [true, false, true, false],
        alignment: "right",
        bold: true,
      },
      { text: "", border: [true, false, true, false] },
      {
        text: roundToTwo(
          parseFloat(item?.taxableAmount || 0) * Number(currencyRate)
        ),
        border: [true, false, true, false],
        alignment: "right",
        bold: true,
      },
    ];
    const additionalItemWithoutTaxDataArray = [
      { text: "", border: [true, false, true, false] },
      {
        text: `Add : ${TrimTextWithLength(item?.name, 50)} ${
          item?.rateType == "FIXED" ? "" : "(" + item?.rate + "%" + ")"
        }`,
        border: [true, false, true, false],
        alignment: "right",
        bold: true,
      },
      { text: "", border: [true, false, true, false] },
      { text: "", border: [true, false, true, false] },
      { text: "", border: [true, false, true, false] },
      { text: "", border: [true, false, true, false] },
      { text: "", border: [true, false, true, false] },
      {
        text: roundToTwo(
          parseFloat(item?.taxableAmount || 0) * Number(currencyRate)
        ),
        border: [true, false, true, false],
        alignment: "right",
        bold: true,
      },
    ];
    const additionalAccItemTaxDataArray = [
      { text: "", border: [true, false, true, false] },
      {
        text: `Add : ${TrimTextWithLength(item?.name, 40)} ${
          item?.rateType == "FIXED" ? "" : "(" + item?.rate + "%" + ")"
        }`,
        border: [true, false, true, false],
        alignment: "right",
        bold: true,
      },
      { text: "", border: [true, false, true, false] },
      { text: "", border: [true, false, true, false] },
      {
        text: roundToTwo(
          parseFloat(item?.igstAmount || 0) * Number(currencyRate)
        ),
        border: [true, false, true, false],
        alignment: "right",
        bold: true,
      },
      {
        text: roundToTwo(
          parseFloat(item?.taxableAmount || 0) * Number(currencyRate)
        ),
        border: [true, false, true, false],
        alignment: "right",
        bold: true,
      },
    ];
    const additionalAccItemWithoutTaxDataArray = [
      { text: "", border: [true, false, true, false] },
      {
        text: `Add : ${TrimTextWithLength(item?.name, 50)} ${
          item?.rateType == "FIXED" ? "" : "(" + item?.rate + "%" + ")"
        }`,
        border: [true, false, true, false],
        alignment: "right",
        bold: true,
      },
      { text: "", border: [true, false, true, false] },
      { text: "", border: [true, false, true, false] },
      {
        text: roundToTwo(
          parseFloat(item?.taxableAmount || 0) * Number(currencyRate)
        ),
        border: [true, false, true, false],
        alignment: "right",
        bold: true,
      },
    ];

    tempAdditionalItemTaxArray.push(additionalItemTaxDataArray);
    tempAdditionalItemWithoutTaxArray.push(additionalItemWithoutTaxDataArray);

    tempAccAdditionalItemTaxArray.push(additionalAccItemTaxDataArray);
    tempAccAdditionalItemWithoutTaxArray.push(
      additionalAccItemWithoutTaxDataArray
    );

    tempAdditionalTaxableAmount += parseFloat(item?.total || 0);
    tempAddTaxTotal +=
      parseFloat(item?.total || 0) + parseFloat(item?.igstAmount || 0);
  });

  // hsn summary data set for igst, cgst, sgst
  pdfData?.hsnItemData?.forEach((item: any) => {
    tempHsnCgstTotal += Number(item?.totalCGstAmount || 0);
    tempHsnSgstTotal += Number(item?.totalSGstAmount || 0);
    tempHsnIgstTotal += Number(item?.totalIGstAmount || 0);
    tempHsnTaxableTotal += Number(item?.totalTaxable || 0);
    tempHsnTotal +=
      Number(item?.totalTaxable || 0) + Number(item?.totalIGstAmount || 0);
    const hsnCSgstItemDataArray = [
      { text: item?.hsn, alignment: "center" },
      {
        text: roundToTwo(Number(item?.cgst || 0)),
        bold: true,
        alignment: "center",
      },
      {
        text: roundToTwo(
          Number(item?.totalCGstAmount || 0) * Number(currencyRate)
        ),
        bold: true,
        alignment: "right",
      },
      {
        text: roundToTwo(Number(item?.sgst || 0)),
        bold: true,
        alignment: "center",
      },
      {
        text: roundToTwo(
          Number(item?.totalSGstAmount || 0) * Number(currencyRate)
        ),
        bold: true,
        alignment: "right",
      },
      {
        text: roundToTwo(
          (Number(item?.totalTaxable || 0) +
            Number(item?.totalIGstAmount || 0)) *
            Number(currencyRate)
        ),
        bold: true,
        alignment: "right",
      },
    ];
    const hsnIgstItemDataArray = [
      { text: item?.hsn, bold: true, alignment: "center" },
      {
        text: roundToTwo(Number(item?.igst || 0)),
        bold: true,
        alignment: "center",
      },
      {
        text: roundToTwo(
          Number(item?.totalIGstAmount || 0) * Number(currencyRate)
        ),
        bold: true,
        alignment: "right",
      },
      {
        text: roundToTwo(
          Number(item?.totalTaxable || 0) +
            Number(item?.totalIGstAmount || 0) * Number(currencyRate)
        ),
        bold: true,
        alignment: "right",
      },
    ];
    tempCSGstHSNArray.push(hsnCSgstItemDataArray);
    tempIGstHSNArray.push(hsnIgstItemDataArray);
  });

  // transport data set
  transportDataArray = isTransport
    ? [
        {
          style: "smaller",
          table: {
            widths: ["15%", "18.33%", "12%", "21.33%", "13%", "20.34%"],
            body: [
              [
                {
                  table: {
                    widths: ["12%", "88%"],
                    body: [
                      [
                        { text: "Transporter:" },
                        {
                          text: pdfData?.transport?.name
                            ? pdfData?.transport?.name
                            : "-",
                        },
                      ],
                    ],
                  },
                  layout: "noBorders",
                  margin: [4, 0, 4, 0],
                  colSpan: 4,
                },
                {},
                {},
                {},
                {
                  text: "Vehicle No:",
                  border: [true, true, false, false],
                  margin: [4, 0, 4, 0],
                },
                {
                  text: pdfData?.vehicleNo ? pdfData?.vehicleNo : "-",
                  bold: true,
                  alignment: "right",
                  border: [false, true, true, true],
                  margin: [4, 0, 4, 0],
                },
              ],
              [
                {
                  text: "Transport Mode:",
                  border: [true, true, false, true],
                  margin: [4, 0, 4, 0],
                },
                {
                  text: pdfData?.transportMode ? pdfData?.transportMode : "-",
                  bold: true,
                  alignment: "right",
                  border: [false, true, true, true],
                  margin: [4, 0, 4, 0],
                },
                {
                  text: "LR No:",
                  border: [true, true, false, true],
                  margin: [4, 0, 4, 0],
                },
                {
                  text: pdfData?.lrNo ? pdfData?.lrNo : "-",
                  bold: true,
                  alignment: "right",
                  border: [false, true, true, true],
                  margin: [4, 0, 4, 0],
                },
                {
                  text: "LR Date:",
                  border: [true, true, false, true],
                  margin: [4, 0, 4, 0],
                },
                {
                  text: pdfData?.lrDate ? pdfData?.lrDate : "-",
                  bold: true,
                  alignment: "right",
                  border: [false, true, true, true],
                  margin: [4, 0, 4, 0],
                },
              ],
            ],
          },
        },
      ]
    : [];

  if (isTransport) {
    pdfLines = pdfLines + 2;
  }

  // invoice data set
  const invoiceDataArray = [
    [
      {
        text: "Invoice No",
      },
      {
        text: ":",
      },
      {
        text: pdfData?.invoiceNo ? pdfData?.invoiceNo : "-",
        bold: true,
      },
    ],
    [
      {
        text: "Invoice Date",
      },
      {
        text: ":",
      },
      {
        text: pdfData?.invoiceDate ? pdfData?.invoiceDate : "-",
        bold: true,
      },
    ],
    ...(pdfData?.dueDate
      ? [
          [
            {
              text: "Due Day",
            },
            {
              text: ":",
            },
            {
              text: pdfData?.dueDate ? pdfData?.dueDate : "-",
              bold: true,
            },
          ],
        ]
      : []),
    ...(pdfData?.OrderNo?.invoiceNo
      ? [
          [
            {
              text: "Order No",
            },
            {
              text: ":",
            },
            {
              text: pdfData?.OrderNo?.invoiceNo
                ? pdfData?.OrderNo?.invoiceNo
                : "",
              bold: true,
            },
          ],
        ]
      : []),
    ...(pdfData?.OrderNo?.invoiceDate
      ? [
          [
            {
              text: "Order Date",
            },
            {
              text: ":",
            },
            {
              text: pdfData?.OrderNo?.invoiceDate
                ? new Date(pdfData?.OrderNo?.invoiceDate)
                    .toISOString()
                    .split("T")[0]
                : "",
              bold: true,
            },
          ],
        ]
      : []),
    ...(eWayBillNo
      ? [
          [
            {
              text: "E-way No",
            },
            {
              text: ":",
            },
            {
              text: eWayBillNo,
              bold: true,
            },
          ],
        ]
      : []),
    ...(eWayBillDate
      ? [
          [
            {
              text: "E-way Date",
            },
            {
              text: ":",
            },
            {
              text: eWayBillDate,
              bold: true,
            },
          ],
        ]
      : []),
  ];

  const calTableData = [
    ...(Number(pdfData?.discountAmount || 0) > 0
      ? [
          [
            {
              text: `Discount ${
                pdfData?.discountType == "PERCENTAGE"
                  ? "(" + pdfData?.discountPercentage + "%)"
                  : ""
              }`,
              margin: [4, 0, 4, 0],
            },
            {
              text: `-${roundToTwo(
                Number(pdfData?.discountAmount || 0) * Number(currencyRate)
              )}`,
              alignment: "right",
            },
          ],
        ]
      : []),
    ...(tempTaxableAmount +
      tempAdditionalTaxableAmount -
      Number(pdfData?.discountAmount || 0) >
    0
      ? [
          [
            { text: "Taxable Amt", bold: true, margin: [4, 0, 4, 0] },
            {
              text: roundToTwo(
                (tempTaxableAmount +
                  tempAdditionalTaxableAmount -
                  Number(pdfData?.discountAmount || 0)) *
                  Number(currencyRate)
              ),
              alignment: "right",
              bold: true,
            },
          ],
        ]
      : []),
    ...(!isIgst && cGSTTotal > 0
      ? [
          [
            {
              text: "CGST",
              margin: [4, 0, 4, 0],
            },
            {
              text: roundToTwo(cGSTTotal * Number(currencyRate)),
              alignment: "right",
            },
          ],
        ]
      : []),
    ...(!isIgst && sGSTTotal > 0
      ? [
          [
            {
              text: "SGST",
              margin: [4, 0, 4, 0],
            },
            {
              text: roundToTwo(sGSTTotal * Number(currencyRate)),
              alignment: "right",
            },
          ],
        ]
      : []),
    ...(isIgst && iGSTTotal > 0
      ? [
          [
            {
              text: "IGST",
              margin: [4, 0, 4, 0],
            },
            {
              text: roundToTwo(iGSTTotal * Number(currencyRate)),
              alignment: "right",
            },
          ],
        ]
      : []),
    ...(cessTotal > 0
      ? [
          [
            {
              text: "CESS",
              margin: [4, 0, 4, 0],
            },
            {
              text: roundToTwo(cessTotal * Number(currencyRate)),
              alignment: "right",
            },
          ],
        ]
      : []),
    ...(tcsAmount > 0
      ? [
          [
            {
              text: "TCS",
              margin: [4, 0, 4, 0],
            },
            {
              text: roundToTwo(tcsAmount),
              alignment: "right",
            },
          ],
        ]
      : []),
    ...(tdsAmount > 0
      ? [
          [
            {
              text: "TDS",
              margin: [4, 0, 4, 0],
            },
            {
              text: `- ${roundToTwo(tdsAmount)}`,
              alignment: "right",
            },
          ],
        ]
      : []),
    ...(roundOffAmount != 0
      ? [
          [
            {
              text: "Round Off",
              margin: [4, 0, 4, 0],
            },
            {
              text:
                roundOffAmount >= 0
                  ? "+" + (roundOffAmount || 0)
                  : roundOffAmount || 0,
              alignment: "right",
            },
          ],
        ]
      : []),
  ];

  const subTotal = tempTaxableAmount + tempAdditionalTaxableAmount;

  // hsn summary dynamic for cgst, sgst, igst table
  let hsnTaxTable: Content = [];

  if (isTaxTable) {
    pdfLines = pdfLines + 2 + tempIGstHSNArray?.length;
    if (isIgst) {
      hsnTaxTable = [
        {
          unbreakable: true,
          table: {
            widths: ["30%", "15%", "25%", "30%"],
            headerRows: 1,
            body: [
              [
                { text: "HSN / SAC", bold: true, alignment: "center" },
                {
                  text: "IGST RATE (%) / AMOUNT",
                  colSpan: 2,
                  bold: true,
                  alignment: "center",
                },
                {},
                { text: "TOTAL TAX AMOUNT", bold: true, alignment: "center" },
              ],
              ...tempIGstHSNArray,
              [
                { text: "TOTAL", bold: true, alignment: "center" },
                {
                  text: roundToTwo(tempHsnIgstTotal * Number(currencyRate)),
                  colSpan: 2,
                  bold: true,
                  alignment: "right",
                },
                {},
                {
                  text: roundToTwo(tempHsnTotal * Number(currencyRate)),
                  bold: true,
                  alignment: "right",
                },
              ],
            ],
          },
        },
      ];
    } else {
      hsnTaxTable = [
        {
          unbreakable: true,
          table: {
            widths: ["20%", "10%", "20%", "10%", "20%", "20%"],
            headerRows: 1,
            body: [
              [
                { text: "HSN / SAC", bold: true, alignment: "center" },
                {
                  text: "CGST RATE (%) / AMOUNT",
                  colSpan: 2,
                  bold: true,
                  alignment: "center",
                },
                {},
                {
                  text: "SGST RATE (%) / AMOUNT",
                  colSpan: 2,
                  bold: true,
                  alignment: "center",
                },
                {},
                { text: "TOTAL TAX AMOUNT", bold: true, alignment: "center" },
              ],
              ...tempCSGstHSNArray,
              [
                { text: "TOTAL", bold: true, alignment: "center" },
                {
                  text: roundToTwo(tempHsnCgstTotal * Number(currencyRate)),
                  colSpan: 2,
                  bold: true,
                  alignment: "right",
                },
                {},
                {
                  text: roundToTwo(tempHsnSgstTotal * Number(currencyRate)),
                  colSpan: 2,
                  bold: true,
                  alignment: "right",
                },
                {},
                {
                  text: roundToTwo(tempHsnTotal * Number(currencyRate)),
                  bold: true,
                  alignment: "right",
                },
              ],
            ],
          },
        },
      ];
    }
  }
  // for invoice title count
  // if (isInvoiceTitle && isPdfType) {
  //   pdfLines = pdfLines + 1;
  // }
  if (isInvoiceTitle) {
    pdfLines = pdfLines + 1;
  }
  // for bill to and ship to lines calc

  const calcOtherAddressRowCount = calcOtherAddressDetails({
    pdfData: pdfData,
    pdfSingleLineLength: 32,
    nameLength: 65,
    addressLength: 105,
    isMsMe: isMsMe,
  });
  pdfLines = pdfLines + calcOtherAddressRowCount;

  //  row count calc of other calc
  const otherCalcRow = calcOtherCalcCount({
    pdfData: pdfData,
    taxableAmount:
      tempTaxableAmount +
      tempAdditionalTaxableAmount -
      Number(pdfData?.discountAmount || 0),
    cGSTTotal: cGSTTotal,
    cessTotal: cessTotal,
    iGSTTotal: iGSTTotal,
    isIgst: isIgst,
    roundOffAmount: roundOffAmount,
    sGSTTotal: sGSTTotal,
    tdsAmount: tdsAmount,
    tcsAmount: tcsAmount,
  });
  pdfLines = pdfLines + Math.max(6, otherCalcRow) + 1; //+1 for amount is words and total amount

  // terms and conditions space = 12 lines + 2 for item table
  pdfLines = pdfLines + 12 + 2;

  // for import and export data

  let importExportTable: any = [];
  if (isImportExport) {
    pdfLines = pdfLines + 2;
    importExportTable = [
      {
        table: {
          widths: ["12%", "5%", "11%", "11%", "12%", "18.5%", "12%", "18.5%"],
          body: [
            [
              {
                text: "Currency Code :",
                margin: [4, 0, 0, 0],
                border: [true, true, false, true],
              },
              {
                text: pdfData?.currencyCode ? pdfData?.currencyCode : "-",
                alignment: "center",
                bold: true,
                border: [false, true, true, true],
              },
              {
                text: "Currency Rate :",
                margin: [4, 0, 0, 0],
                border: [true, true, false, true],
              },
              {
                text: pdfData?.currencyRate ? pdfData?.currencyRate : "-",
                alignment: "right",
                bold: true,
                border: [false, true, true, true],
              },
              {
                text: "Port Code :",
                margin: [4, 0, 0, 0],
                border: [true, true, false, true],
              },
              {
                text: pdfData?.portCode ? pdfData?.portCode : "-",
                alignment: "right",
                bold: true,
                border: [false, true, true, true],
              },
              {
                text: "Port Of Loading :",
                margin: [4, 0, 0, 0],
                border: [true, true, false, true],
              },
              {
                text: pdfData?.portOfLoading ? pdfData?.portOfLoading : "-",
                alignment: "right",
                bold: true,
                border: [false, true, true, true],
              },
            ],
            [
              {
                text: "Port Of Discharge :",
                margin: [4, 0, 0, 0],
                border: [true, true, false, true],
              },
              {
                text: pdfData?.portOfDischarge ? pdfData?.portOfDischarge : "-",
                alignment: "right",
                colSpan: 3,
                bold: true,
                border: [false, true, true, true],
              },
              {},
              {},
              {
                text: "Shipping Bill No :",
                margin: [4, 0, 0, 0],
                border: [true, true, false, true],
              },
              {
                text: pdfData?.shippingBillNo ? pdfData?.shippingBillNo : "-",
                alignment: "right",
                bold: true,
                border: [false, true, true, true],
              },
              {
                text: "Shipping Date :",
                margin: [4, 0, 0, 0],
                border: [true, true, false, true],
              },
              {
                text: pdfData?.shippingDate ? pdfData?.shippingDate : "-",
                alignment: "right",
                bold: true,
                border: [false, true, true, true],
              },
            ],
          ],
        },
      },
    ];
  }

  let tempEmptyItemArray: any = [];
  if (pdfLines < 72) {
    tempEmptyItemArray = addEmptyItemDataArray({
      isTax: isTax,
      pdfLines: pdfLines,
      totalLines: 72,
      isAcc: isAcc,
    });
  }

  // item table dynamic for with tax and without tax

  let finalItemTable = [];
  if (isTax && isAcc) {
    // account
    // for isTax && isAcc
    finalItemTable = [
      {
        // style:"itemTable",
        table: {
          widths: ["4%", "60%", "7%", "10%", "7%", "12%"],
          headerRows: 1,
          body: [
            //   table header
            [
              {
                text: "SR",
                alignment: "center",
                bold: true,
              },
              {
                text: "DESCRIPTION",
                bold: true,
              },
              {
                text: "HSN / SAC",
                alignment: "center",
                bold: true,
              },
              {
                text: "RATE",
                alignment: "center",
                bold: true,
              },
              {
                text: "TAX (%)",
                alignment: "center",
                bold: true,
              },
              {
                text: "TAXABLE VALUE",
                alignment: "center",
                bold: true,
              },
            ],
            // account items
            ...tempAccItemTaxArray,
            ...tempAccAdditionalItemTaxArray,
            ...tempEmptyItemArray,
            // total
            [
              {},
              {
                text: "Total",
                bold: true,
                alignment: "right",
              },
              {},
              {},
              {
                text: "",
                // text: roundToTwo(
                //   parseFloat(pdfData?.igstAmount || 0) * Number(currencyRate)
                // ),
                alignment: "right",
                bold: true,
              },
              {
                text: roundToTwo((subTotal || 0) * Number(currencyRate)),
                alignment: "right",
                bold: true,
              },
            ],
          ],
        },
      },
    ];
  } else if (!isTax && isAcc) {
    // account
    // for !isTax && isAcc
    finalItemTable = [
      {
        // style:"itemTable",
        table: {
          widths: ["4%", "67%", "7%", "10%", "12%"],
          headerRows: 1,
          body: [
            //   table header
            [
              {
                text: "SR",
                alignment: "center",
                bold: true,
              },
              {
                text: "DESCRIPTION",
                bold: true,
              },
              {
                text: "HSN / SAC",
                alignment: "center",
                bold: true,
              },
              {
                text: "RATE",
                alignment: "center",
                bold: true,
              },
              {
                text: "TAXABLE VALUE",
                alignment: "center",
                bold: true,
              },
            ],
            // account items
            ...tempAccItemWithoutTaxArray,
            ...tempAccAdditionalItemWithoutTaxArray,
            ...tempEmptyItemArray,
            // total
            [
              {},
              {
                text: "Total",
                bold: true,
                alignment: "right",
              },
              {},
              {},
              {
                text: roundToTwo((subTotal || 0) * Number(currencyRate)),
                alignment: "right",
                bold: true,
              },
            ],
          ],
        },
      },
    ];
  } else if (isTax && !isAcc) {
    // item
    // for isTax && !isAcc
    finalItemTable = [
      {
        // style:"itemTable",
        table: {
          widths: ["4%", "36%", "7%", "10%", "7%", "10%", "7%", "7%", "12%"],
          headerRows: 1,
          body: [
            //   table header
            [
              {
                text: "SR",
                alignment: "center",
                bold: true,
              },
              {
                text: "DESCRIPTION",
                bold: true,
              },
              {
                text: "HSN / SAC",
                alignment: "center",
                bold: true,
              },
              {
                text: "QTY",
                alignment: "center",
                bold: true,
              },
              {
                text: "UNIT",
                alignment: "center",
                bold: true,
              },
              {
                text: "RATE",
                alignment: "center",
                bold: true,
              },
              {
                text: "TAX (%)",
                alignment: "center",
                bold: true,
              },
              {
                text: "DIS",
                alignment: "center",
                bold: true,
              },
              {
                text: "TAXABLE VALUE",
                alignment: "center",
                bold: true,
              },
            ],
            // items
            ...tempItemTaxArray,
            ...tempAdditionalItemTaxArray,
            ...tempEmptyItemArray,
            // total
            [
              {},
              {
                text: "Total",
                bold: true,
                alignment: "right",
              },
              {},
              {
                text: pdfData?.qtyTotle,
                alignment: "right",
                bold: true,
              },
              {},
              {},
              {
                text: "",
                // text: roundToTwo(
                //   parseFloat(pdfData?.igstAmount || 0) * Number(currencyRate)
                // ),
                alignment: "right",
                bold: true,
              },
              {},
              {
                text: roundToTwo((subTotal || 0) * Number(currencyRate)),
                alignment: "right",
                bold: true,
              },
            ],
          ],
        },
      },
    ];
  } else {
    // item
    // for !isTax && !isAcc
    finalItemTable = [
      {
        // style:"itemTable",
        table: {
          widths: ["4%", "43%", "7%", "10%", "7%", "10%", "7%", "12%"],
          headerRows: 1,
          body: [
            //   table header
            [
              {
                text: "SR",
                alignment: "center",
                bold: true,
              },
              {
                text: "DESCRIPTION",
                bold: true,
              },
              {
                text: "HSN / SAC",
                alignment: "center",
                bold: true,
              },
              {
                text: "QTY",
                alignment: "center",
                bold: true,
              },
              {
                text: "UNIT",
                alignment: "center",
                bold: true,
              },
              {
                text: "RATE",
                alignment: "center",
                bold: true,
              },
              {
                text: "DIS",
                alignment: "center",
                bold: true,
              },
              {
                text: "TAXABLE VALUE",
                alignment: "center",
                bold: true,
              },
            ],
            // items
            ...tempItemWithoutTaxArray,
            ...tempAdditionalItemWithoutTaxArray,
            ...tempEmptyItemArray,
            // total
            [
              {},
              {
                text: "Total",
                bold: true,
                alignment: "right",
              },
              {},
              {
                text: pdfData?.qtyTotle,
                alignment: "right",
                bold: true,
              },
              {},
              {},
              {},
              {
                text: roundToTwo((subTotal || 0) * Number(currencyRate)),
                alignment: "right",
                bold: true,
              },
            ],
          ],
        },
      },
    ];
  }
  const logo = `
<svg xmlns="http://www.w3.org/2000/svg" width="332" height="88" viewBox="0 0 332 88" fill="none">
<path fill-rule="evenodd" clip-rule="evenodd" d="M259.716 0H331.793V72.0769H259.716V0ZM283.524 47.7176C282.73 48.3732 282.334 49.3049 282.334 50.5125C282.334 51.7202 282.73 52.669 283.524 53.3591C284.318 54.0147 285.284 54.3425 286.422 54.3425C287.527 54.3425 288.475 54.0147 289.269 53.3591C290.063 52.669 290.459 51.7202 290.459 50.5125C290.459 49.3049 290.063 48.3732 289.269 47.7176C288.475 47.0276 287.527 46.6825 286.422 46.6825C285.284 46.6825 284.318 47.0276 283.524 47.7176ZM300.976 54.0837H308.067V17.854H300.976C300.286 19.2341 299.32 20.3728 298.077 21.2699C296.835 22.1325 295.438 22.5466 293.885 22.5121V28.7746C294.541 28.7746 295.214 28.7056 295.904 28.5676C296.594 28.4296 297.249 28.2398 297.87 27.9983C298.526 27.7568 299.113 27.4635 299.63 27.1184C300.182 26.7389 300.631 26.3421 300.976 25.928V54.0837Z" fill="#105F62"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M0 0H259.534V72.0769H0V0ZM42.2024 46.8378C40.7532 47.7004 39.1487 48.1317 37.389 48.1317C36.0088 48.1317 34.7149 47.8729 33.5072 47.3553C32.2996 46.8033 31.2472 46.0097 30.35 44.9745C29.4529 43.9394 28.7456 42.6627 28.228 41.1445C27.7104 39.6263 27.4517 37.8838 27.4517 35.9171C27.4517 33.9848 27.7104 32.2769 28.228 30.7932C28.7456 29.275 29.4529 27.9983 30.35 26.9632C31.2472 25.928 32.2996 25.1517 33.5072 24.6341C34.7149 24.082 36.0088 23.806 37.389 23.806C39.1487 23.806 40.7532 24.2545 42.2024 25.1517C43.6516 26.0143 44.8075 27.3255 45.6701 29.0852L51.5186 25.2552C50.0004 22.7708 47.9991 20.8731 45.5148 19.5619C43.065 18.2508 40.3391 17.5952 37.3372 17.5952C34.9909 17.5952 32.7826 18.0092 30.7123 18.8373C28.6766 19.6309 26.8823 20.8213 25.3296 22.4086C23.8114 23.9613 22.6038 25.8763 21.7067 28.1536C20.8095 30.4309 20.361 33.036 20.361 35.9688C20.361 38.9017 20.8095 41.5068 21.7067 43.7841C22.6038 46.0614 23.8114 47.9937 25.3296 49.5809C26.8823 51.1336 28.6766 52.324 30.7123 53.1521C32.7826 53.9457 34.9909 54.3425 37.3372 54.3425C40.3391 54.3425 43.065 53.6869 45.5148 52.3758C47.9991 51.0646 50.0004 49.1668 51.5186 46.6825L45.6701 42.8525C44.8075 44.6122 43.6516 45.9407 42.2024 46.8378ZM63.1538 17.854H56.1148V54.0837H63.1538V37.9356H77.4387V54.0837H84.4776V17.854H77.4387V31.673H63.1538V17.854ZM105.232 24.7894L109.631 39.5401H100.832L105.232 24.7894ZM96.433 54.0837L98.9173 45.7509H111.494L113.979 54.0837H121.587L110.097 17.854H100.418L88.9283 54.0837H96.433ZM133.106 36.0724V24.1165H136.833C139.317 24.1165 141.215 24.6168 142.526 25.6175C143.872 26.5836 144.545 28.0673 144.545 30.0686C144.545 32.1043 143.872 33.6225 142.526 34.6232C141.215 35.5893 139.317 36.0724 136.833 36.0724H133.106ZM133.106 54.0837V42.3349H137.92C139.99 42.3349 141.871 42.0934 143.561 41.6103C145.286 41.0928 146.736 40.3337 147.909 39.333C149.116 38.2979 150.048 37.0212 150.704 35.503C151.359 33.9503 151.687 32.1388 151.687 30.0686C151.687 27.9983 151.308 26.2041 150.548 24.6859C149.824 23.1677 148.789 21.9082 147.443 20.9076C146.097 19.8725 144.476 19.1134 142.578 18.6303C140.68 18.1127 138.558 17.854 136.212 17.854H126.016V54.0837H133.106ZM153.864 24.1165H163.956V54.0837H171.047V24.1165H181.14V17.854H153.864V24.1165ZM208.498 17.854H185.052V54.0837H208.498V47.8212H192.091V37.9356H204.771V31.673H192.091V24.1165H208.498V17.854ZM220.8 35.089V24.1165H225.096C227.442 24.1165 229.253 24.5651 230.53 25.4622C231.807 26.3593 232.445 27.7223 232.445 29.551C232.445 31.4142 231.807 32.8117 230.53 33.7433C229.253 34.6404 227.442 35.089 225.096 35.089H220.8ZM226.131 41.3516L232.342 54.0837H239.639L232.859 40.2129C234.964 39.3848 236.603 38.0909 237.776 36.3311C238.949 34.5714 239.536 32.3114 239.536 29.551C239.536 27.5842 239.191 25.8763 238.501 24.4271C237.811 22.9434 236.81 21.7185 235.499 20.7523C234.222 19.7862 232.669 19.0616 230.841 18.5785C229.012 18.0955 226.976 17.854 224.733 17.854H213.761V54.0837H220.8V41.3516H226.131Z" fill="#43916F"/>
<path d="M55.07 87.0896C54.5376 87.0896 54.0799 86.9922 53.6969 86.7974C53.3204 86.6027 52.9893 86.3203 52.7036 85.9502L53.3269 85.327C53.5411 85.6256 53.7878 85.8528 54.067 86.0086C54.3461 86.158 54.6902 86.2326 55.0992 86.2326C55.5017 86.2326 55.8231 86.145 56.0633 85.9697C56.31 85.7944 56.4333 85.5542 56.4333 85.2491C56.4333 84.9959 56.3749 84.7914 56.258 84.6356C56.1412 84.4797 55.9821 84.3531 55.7809 84.2558C55.5861 84.1519 55.3719 84.061 55.1382 83.9831C54.9044 83.8987 54.6707 83.8111 54.437 83.7202C54.2033 83.6228 53.9858 83.5059 53.7846 83.3696C53.5898 83.2268 53.434 83.0417 53.3171 82.8145C53.2003 82.5873 53.1418 82.3016 53.1418 81.9576C53.1418 81.581 53.2327 81.2564 53.4145 80.9837C53.6028 80.7111 53.856 80.5033 54.1741 80.3605C54.4987 80.2112 54.8622 80.1365 55.2648 80.1365C55.7062 80.1365 56.099 80.2242 56.4431 80.3995C56.7936 80.5683 57.0825 80.7922 57.3098 81.0714L56.6865 81.6946C56.4853 81.4609 56.2678 81.2856 56.0341 81.1688C55.8068 81.0519 55.5439 80.9935 55.2453 80.9935C54.8817 80.9935 54.5928 81.0746 54.3786 81.2369C54.1643 81.3927 54.0572 81.6135 54.0572 81.8991C54.0572 82.1264 54.1157 82.3114 54.2325 82.4542C54.3559 82.597 54.5149 82.7171 54.7097 82.8145C54.9044 82.9054 55.1187 82.9931 55.3524 83.0774C55.5926 83.1554 55.8296 83.243 56.0633 83.3404C56.297 83.4378 56.5112 83.5611 56.706 83.7104C56.9008 83.8597 57.0566 84.0545 57.1734 84.2947C57.2968 84.5284 57.3585 84.8238 57.3585 85.1809C57.3585 85.7782 57.1507 86.2456 56.7352 86.5832C56.3262 86.9208 55.7711 87.0896 55.07 87.0896ZM66.0317 86.9922V84.0221L63.529 80.2339H64.5905L66.4992 83.1554L68.4078 80.2339H69.4498L66.9471 83.9831V86.9922H66.0317ZM76.1265 86.9922V80.2339H76.7693L80.5282 85.2491V80.2339H81.4436V86.9922H80.8009L77.0419 81.977V86.9922H76.1265ZM91.9507 87.0896C91.4573 87.0896 91.0028 87.0019 90.5873 86.8266C90.1783 86.6449 89.818 86.3949 89.5064 86.0768C89.2013 85.7587 88.9643 85.3919 88.7955 84.9764C88.6267 84.5544 88.5423 84.1 88.5423 83.613C88.5423 83.1261 88.6267 82.6749 88.7955 82.2594C88.9643 81.8375 89.2013 81.4674 89.5064 81.1493C89.8115 80.8312 90.1686 80.5845 90.5776 80.4092C90.9931 80.2274 91.4475 80.1365 91.9409 80.1365C92.4668 80.1365 92.931 80.2274 93.3335 80.4092C93.7425 80.591 94.1028 80.8377 94.4144 81.1493L93.7814 81.7823C93.5672 81.5421 93.3043 81.3538 92.9927 81.2175C92.681 81.0811 92.3305 81.013 91.9409 81.013C91.4605 81.013 91.0353 81.1266 90.6652 81.3538C90.3017 81.5745 90.0128 81.8797 89.7985 82.2692C89.5908 82.6587 89.4869 83.1067 89.4869 83.613C89.4869 84.1194 89.5908 84.5674 89.7985 84.9569C90.0128 85.3464 90.3049 85.6548 90.675 85.882C91.045 86.1028 91.467 86.2131 91.9409 86.2131C92.3629 86.2131 92.7297 86.145 93.0413 86.0086C93.353 85.8658 93.6159 85.6743 93.8301 85.4341L94.4631 86.0573C94.1515 86.3819 93.7847 86.6351 93.3627 86.8169C92.9472 86.9987 92.4765 87.0896 91.9507 87.0896ZM101.431 86.9922V80.2339H102.346V86.9922H101.431ZM109.784 86.9922V80.2339H110.427L114.186 85.2491V80.2339H115.101V86.9922H114.458L110.699 81.977V86.9922H109.784ZM125.598 87.0896C125.125 87.0896 124.68 87.0019 124.264 86.8266C123.855 86.6449 123.495 86.3949 123.183 86.0768C122.878 85.7587 122.638 85.3886 122.463 84.9667C122.287 84.5447 122.2 84.0902 122.2 83.6033C122.2 83.1164 122.287 82.6652 122.463 82.2497C122.638 81.8277 122.881 81.4577 123.193 81.1396C123.505 80.8214 123.868 80.5747 124.284 80.3995C124.706 80.2242 125.163 80.1365 125.657 80.1365C126.196 80.1365 126.692 80.2436 127.147 80.4579C127.601 80.6656 127.981 80.961 128.286 81.3441L127.653 81.977C127.439 81.6654 127.157 81.4285 126.806 81.2662C126.455 81.0974 126.072 81.013 125.657 81.013C125.157 81.013 124.719 81.1233 124.342 81.3441C123.966 81.5648 123.67 81.8699 123.456 82.2594C123.248 82.649 123.144 83.0969 123.144 83.6033C123.144 84.1162 123.248 84.5674 123.456 84.9569C123.67 85.3464 123.959 85.6516 124.323 85.8723C124.693 86.093 125.108 86.2034 125.569 86.2034C126.218 86.2034 126.744 86.0346 127.147 85.697C127.556 85.3594 127.796 84.8693 127.867 84.2266H125.53V83.3891H128.841V83.5254C128.841 84.3109 128.702 84.9667 128.422 85.4925C128.15 86.0184 127.767 86.4176 127.273 86.6903C126.786 86.9565 126.228 87.0896 125.598 87.0896ZM145.495 86.9922V84.0221L142.992 80.2339H144.053L145.962 83.1554L147.871 80.2339H148.913L146.41 83.9831V86.9922H145.495ZM158.315 87.0896C157.834 87.0896 157.387 87.0019 156.971 86.8266C156.562 86.6449 156.198 86.3949 155.88 86.0768C155.569 85.7587 155.325 85.3886 155.15 84.9667C154.981 84.5447 154.897 84.0902 154.897 83.6033C154.897 83.1164 154.981 82.6652 155.15 82.2497C155.325 81.8277 155.565 81.4609 155.871 81.1493C156.182 80.8312 156.543 80.5845 156.952 80.4092C157.367 80.2274 157.815 80.1365 158.295 80.1365C158.776 80.1365 159.221 80.2274 159.63 80.4092C160.045 80.5845 160.409 80.8312 160.72 81.1493C161.032 81.4609 161.275 81.8277 161.451 82.2497C161.626 82.6717 161.714 83.1261 161.714 83.613C161.714 84.1 161.626 84.5544 161.451 84.9764C161.275 85.3919 161.032 85.7587 160.72 86.0768C160.415 86.3949 160.055 86.6449 159.639 86.8266C159.23 87.0019 158.789 87.0896 158.315 87.0896ZM158.295 86.2131C158.776 86.2131 159.201 86.1028 159.571 85.882C159.948 85.6548 160.24 85.3464 160.448 84.9569C160.662 84.5609 160.769 84.1097 160.769 83.6033C160.769 83.1034 160.662 82.6587 160.448 82.2692C160.233 81.8797 159.941 81.5745 159.571 81.3538C159.201 81.1266 158.776 81.013 158.295 81.013C157.815 81.013 157.39 81.1266 157.02 81.3538C156.65 81.5745 156.361 81.8797 156.153 82.2692C155.945 82.6522 155.841 83.0969 155.841 83.6033C155.841 84.1097 155.945 84.5609 156.153 84.9569C156.361 85.3464 156.65 85.6548 157.02 85.882C157.39 86.1028 157.815 86.2131 158.295 86.2131ZM171.344 87.0896C170.844 87.0896 170.396 86.976 170 86.7487C169.611 86.5215 169.302 86.2131 169.075 85.8236C168.848 85.4341 168.734 84.9894 168.734 84.4895V80.2339H169.65V84.47C169.65 84.8271 169.724 85.1354 169.874 85.3951C170.023 85.6548 170.224 85.8561 170.477 85.9989C170.737 86.1417 171.026 86.2131 171.344 86.2131C171.669 86.2131 171.958 86.1417 172.211 85.9989C172.464 85.8561 172.662 85.6548 172.805 85.3951C172.954 85.1354 173.029 84.8303 173.029 84.4797V80.2339H173.954V84.4992C173.954 84.9991 173.84 85.4438 173.613 85.8333C173.386 86.2229 173.074 86.5312 172.678 86.7585C172.289 86.9792 171.844 87.0896 171.344 87.0896ZM181.302 86.9922V80.2339H183.786C184.214 80.2339 184.584 80.3183 184.896 80.4871C185.214 80.6494 185.461 80.8734 185.636 81.159C185.811 81.4447 185.899 81.7725 185.899 82.1426C185.899 82.6944 185.72 83.1424 185.363 83.4865C185.006 83.8305 184.529 84.0156 183.932 84.0415L186.357 86.9922H185.198L182.812 84.0513H182.218V86.9922H181.302ZM183.756 81.0324H182.218V83.282H183.747C184.143 83.282 184.448 83.1813 184.662 82.9801C184.876 82.7788 184.983 82.5061 184.983 82.1621C184.983 81.8375 184.876 81.568 184.662 81.3538C184.448 81.1396 184.146 81.0324 183.756 81.0324ZM201.148 86.9922V80.2339H201.79L205.549 85.2491V80.2339H206.465V86.9922H205.822L202.063 81.977V86.9922H201.148ZM216.436 87.0896C215.936 87.0896 215.488 86.976 215.092 86.7487C214.703 86.5215 214.394 86.2131 214.167 85.8236C213.94 85.4341 213.826 84.9894 213.826 84.4895V80.2339H214.742V84.47C214.742 84.8271 214.816 85.1354 214.966 85.3951C215.115 85.6548 215.316 85.8561 215.57 85.9989C215.829 86.1417 216.118 86.2131 216.436 86.2131C216.761 86.2131 217.05 86.1417 217.303 85.9989C217.556 85.8561 217.754 85.6548 217.897 85.3951C218.046 85.1354 218.121 84.8303 218.121 84.4797V80.2339H219.046V84.4992C219.046 84.9991 218.932 85.4438 218.705 85.8333C218.478 86.2229 218.166 86.5312 217.77 86.7585C217.381 86.9792 216.936 87.0896 216.436 87.0896ZM226.395 86.9922V80.2339H227.037L229.686 84.5869L232.325 80.2339H232.968V86.9922H232.053V82.24L230.007 85.6094H229.365L227.31 82.24V86.9922H226.395ZM240.407 86.9922V80.2339H242.938C243.373 80.2339 243.74 80.3151 244.039 80.4774C244.338 80.6332 244.562 80.8409 244.711 81.1006C244.867 81.3603 244.945 81.6459 244.945 81.9576C244.938 82.5743 244.665 83.0482 244.127 83.3793C244.477 83.5481 244.75 83.7786 244.945 84.0707C245.139 84.3629 245.237 84.7005 245.237 85.0835C245.237 85.4406 245.149 85.7652 244.974 86.0573C244.798 86.343 244.545 86.5702 244.214 86.739C243.883 86.9078 243.484 86.9922 243.016 86.9922H240.407ZM242.919 81.0324H241.322V83.0385H242.958C243.283 83.0385 243.539 82.9541 243.727 82.7853C243.922 82.61 244.019 82.3601 244.019 82.0355C244.019 81.7109 243.919 81.4642 243.718 81.2954C243.516 81.1201 243.25 81.0324 242.919 81.0324ZM243.094 83.837H241.322V86.1937H243.065C243.448 86.1937 243.75 86.08 243.971 85.8528C244.198 85.6191 244.312 85.3399 244.312 85.0153C244.312 84.6907 244.201 84.4148 243.98 84.1876C243.76 83.9539 243.464 83.837 243.094 83.837ZM252.317 86.9922V80.2339H256.767V81.0714H253.232V83.1359H256.494V83.9344H253.232V86.1547H256.816V86.9922H252.317ZM263.904 86.9922V80.2339H266.387C266.815 80.2339 267.185 80.3183 267.497 80.4871C267.815 80.6494 268.062 80.8734 268.237 81.159C268.412 81.4447 268.5 81.7725 268.5 82.1426C268.5 82.6944 268.322 83.1424 267.964 83.4865C267.607 83.8305 267.13 84.0156 266.533 84.0415L268.958 86.9922H267.799L265.413 84.0513H264.819V86.9922H263.904ZM266.358 81.0324H264.819V83.282H266.348C266.744 83.282 267.049 83.1813 267.263 82.9801C267.478 82.7788 267.585 82.5061 267.585 82.1621C267.585 81.8375 267.478 81.568 267.263 81.3538C267.049 81.1396 266.747 81.0324 266.358 81.0324ZM277.418 87.0896C276.885 87.0896 276.428 86.9922 276.044 86.7974C275.668 86.6027 275.337 86.3203 275.051 85.9502L275.674 85.327C275.889 85.6256 276.135 85.8528 276.415 86.0086C276.694 86.158 277.038 86.2326 277.447 86.2326C277.849 86.2326 278.171 86.145 278.411 85.9697C278.658 85.7944 278.781 85.5542 278.781 85.2491C278.781 84.9959 278.722 84.7914 278.606 84.6356C278.489 84.4797 278.33 84.3531 278.128 84.2558C277.934 84.1519 277.719 84.061 277.486 83.9831C277.252 83.8987 277.018 83.8111 276.785 83.7202C276.551 83.6228 276.333 83.5059 276.132 83.3696C275.937 83.2268 275.782 83.0417 275.665 82.8145C275.548 82.5873 275.489 82.3016 275.489 81.9576C275.489 81.581 275.58 81.2564 275.762 80.9837C275.95 80.7111 276.204 80.5033 276.522 80.3605C276.846 80.2112 277.21 80.1365 277.612 80.1365C278.054 80.1365 278.447 80.2242 278.791 80.3995C279.141 80.5683 279.43 80.7922 279.657 81.0714L279.034 81.6946C278.833 81.4609 278.615 81.2856 278.382 81.1688C278.154 81.0519 277.891 80.9935 277.593 80.9935C277.229 80.9935 276.94 81.0746 276.726 81.2369C276.512 81.3927 276.405 81.6135 276.405 81.8991C276.405 82.1264 276.463 82.3114 276.58 82.4542C276.703 82.597 276.862 82.7171 277.057 82.8145C277.252 82.9054 277.466 82.9931 277.7 83.0774C277.94 83.1554 278.177 83.243 278.411 83.3404C278.645 83.4378 278.859 83.5611 279.054 83.7104C279.248 83.8597 279.404 84.0545 279.521 84.2947C279.644 84.5284 279.706 84.8238 279.706 85.1809C279.706 85.7782 279.498 86.2456 279.083 86.5832C278.674 86.9208 278.119 87.0896 277.418 87.0896Z" fill="#072B2C"/>
</svg> 
  `;

  let finalData = [];

  const createInvPdfData = async (invCount: number) => {
    const newInvData = [
      // title
      ...createInvoiceTitleArray(invCount),
      // e-invoice data
      ...eInvoiceTableData,
      ...companyDetailsArray,

      {
        table: {
          widths: ["35%", "35%", "30%"],
          body: [
            [
              // bill to
              {
                margin: [4, 0, 4, 0],
                table: {
                  widths: ["35%", "3%", "62%"],
                  body: [
                    [
                      {
                        text: billToName,
                      },
                      {
                        text: ":",
                      },
                      {
                        text: TrimTextWithLength(
                          pdfData?.billTo?.billingName ? pdfData?.billTo?.billingName : "-",
                          65
                        ),
                        bold: true,
                      },
                    ],
                    [
                      {
                        text: "Address",
                      },
                      {
                        text: ":",
                      },
                      {
                        text: TrimTextWithLength(
                          PdfAddress({
                            address: pdfData?.billToAddress
                              ? pdfData?.billToAddress?.replace(/\n/g, " ")
                              : "",
                            city: pdfData?.billToCity
                              ? pdfData?.billToCity
                              : "",
                            state: pdfData?.billToState
                              ? pdfData?.billToState
                              : "",
                            pinCode: pdfData?.billToPincode
                              ? pdfData?.billToPincode
                              : "",
                          }),
                          106
                        ),
                        bold: true,
                      },
                    ],
                    ...(pdfData?.billTo?.phoneNumber ||
                    pdfData?.billTo?.AltPhoneNumber
                      ? [
                          [
                            {
                              text: "Mobile No",
                            },
                            {
                              text: ":",
                            },
                            {
                              text: pdfData?.billTo?.phoneNumber
                                ? pdfData?.billTo?.phoneNumber
                                : pdfData?.billTo?.AltPhoneNumber
                                ? pdfData?.billTo?.AltPhoneNumber
                                : "-",
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                    ...(pdfData?.billTo?.email
                      ? [
                          [
                            {
                              text: "Email",
                            },
                            {
                              text: ":",
                            },
                            {
                              text: pdfData?.billTo?.email
                                ? pdfData?.billTo?.email
                                : "-",
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                    ...(pdfData?.billTo?.gstNumber
                      ? [
                          [
                            {
                              text: "GSTIN",
                            },
                            {
                              text: ":",
                            },
                            {
                              text: pdfData?.billTo?.gstNumber
                                ? pdfData?.billTo?.gstNumber
                                : "-",
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                    [
                      {
                        text: "Place of Supply",
                      },
                      {
                        text: ":",
                      },
                      {
                        text:
                          pdfData?.billToStateCode?.code +
                          " - " +
                          pdfData?.billToState,
                        bold: true,
                      },
                    ],
                    [
                      {
                        text: "Country",
                      },
                      {
                        text: ":",
                      },
                      {
                        text: pdfData?.billToCountry
                          ? pdfData?.billToCountry
                          : "India",
                        bold: true,
                      },
                    ],
                    ...(pdfData?.billTo?.msmeNumber && isMsMe
                      ? [
                          [
                            {
                              text: "MSME No",
                            },
                            {
                              text: ":",
                            },
                            {
                              text: pdfData?.billTo?.msmeNumber
                                ? pdfData?.billTo?.msmeNumber
                                : "-",
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                  ],
                },
                layout: "noBorders",
              },
              // ship to
              {
                margin: [4, 0, 4, 0],
                table: {
                  widths: ["35%", "3%", "62%"],
                  body: [
                    [
                      {
                        text: shipToName,
                      },
                      {
                        text: ":",
                      },
                      {
                        text: TrimTextWithLength(
                          pdfData?.shipTo?.billingName ? pdfData?.shipTo?.billingName : "-",
                          65
                        ),
                        bold: true,
                      },
                    ],
                    [
                      {
                        text: "Address",
                      },
                      {
                        text: ":",
                      },
                      {
                        text: TrimTextWithLength(
                          PdfAddress({
                            address: pdfData?.shipToAddress
                              ? pdfData?.shipToAddress?.replace(/\n/g, " ")
                              : "",
                            city: pdfData?.shipToCity
                              ? pdfData?.shipToCity
                              : "",
                            state: pdfData?.shipToState
                              ? pdfData?.shipToState
                              : "",
                            pinCode: pdfData?.shipToPincode
                              ? pdfData?.shipToPincode
                              : "",
                          }),
                          106
                        ),
                        bold: true,
                      },
                    ],
                    ...(pdfData?.shipTo?.phoneNumber ||
                    pdfData?.shipTo?.AltPhoneNumber
                      ? [
                          [
                            {
                              text: "Mobile No",
                            },
                            {
                              text: ":",
                            },
                            {
                              text: pdfData?.shipTo?.phoneNumber
                                ? pdfData?.shipTo?.phoneNumber
                                : pdfData?.shipTo?.AltPhoneNumber
                                ? pdfData?.shipTo?.AltPhoneNumber
                                : "-",
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                    ...(pdfData?.shipTo?.email
                      ? [
                          [
                            {
                              text: "Email",
                            },
                            {
                              text: ":",
                            },
                            {
                              text: pdfData?.shipTo?.email
                                ? pdfData?.shipTo?.email
                                : "-",
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                    ...(pdfData?.shipTo?.gstNumber
                      ? [
                          [
                            {
                              text: "GSTIN",
                            },
                            {
                              text: ":",
                            },
                            {
                              text: pdfData?.shipTo?.gstNumber
                                ? pdfData?.shipTo?.gstNumber
                                : "-",
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                    [
                      {
                        text: "Place of Supply",
                      },
                      {
                        text: ":",
                      },
                      {
                        text:
                          pdfData?.shipToStateCode?.code +
                          " - " +
                          pdfData?.shipToState,
                        bold: true,
                      },
                    ],
                    [
                      {
                        text: "Country",
                      },
                      {
                        text: ":",
                      },
                      {
                        text: pdfData?.shipToCountry
                          ? pdfData?.shipToCountry
                          : "India",
                        bold: true,
                      },
                    ],
                    ...(pdfData?.shipTo?.msmeNumber && isMsMe
                      ? [
                          [
                            {
                              text: "MSME No",
                            },
                            {
                              text: ":",
                            },
                            {
                              text: pdfData?.shipTo?.msmeNumber
                                ? pdfData?.shipTo?.msmeNumber
                                : "-",
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                  ],
                },
                layout: "noBorders",
              },
              // invoice
              {
                margin: [4, 0, 4, 0],
                table: {
                  widths: ["40%", "3%", "57%"],
                  body: invoiceDataArray,
                },
                layout: "noBorders",
              },
            ],
          ],
        },
      },
      //   transport details
      ...transportDataArray,
      ...importExportTable,
      // with tax
      ...finalItemTable,
      //   bank details narration and amount calc
      {
        // style:"smaller",
        unbreakable: true,

        table: {
          widths: ["42%", "38%", "20%"],

          body: [
            [
              // bank details
              {
                table: {
                  widths: ["100%"],
                  body: [
                    [
                      {
                        text: "Bank Details",
                        bold: true,
                        margin: [4, 0, 4, 0],
                      },
                    ],
                  ],
                },
                layout: "noBorders",
                border: [true, true, true, true],
              },
              // Narrations
              {
                table: {
                  widths: ["100%"],
                  body: [
                    [
                      {
                        text: "Narration/Note",
                        bold: true,
                        margin: [4, 0, 4, 0],
                      },
                    ],
                  ],
                },
                layout: "noBorders",
                border: [true, true, true, true],
              },
              // Calc
              {
                table: {
                  widths: ["50%", "50%"],
                  body: calTableData?.length > 0 ? calTableData : [[" ", " "]],
                },
                layout: "noBorders",
                border: [true, true, true, false],
                rowSpan: 2,
              },
            ],
            [
              // bank details
              {
                table: {
                  widths: ["30%", "3%", "67%"],
                  body: [
                    [
                      { text: "A/C Holder Name", margin: [4, 0, 4, 0] },
                      { text: ":" },
                      {
                        text: pdfData?.bankAccHolderName
                          ? pdfData?.bankAccHolderName
                          : "-",
                        bold: true,
                        margin: [4, 0, 4, 0],
                      },
                    ],
                    [
                      { text: "Bank Name", margin: [4, 0, 4, 0] },
                      { text: ":" },
                      {
                        text: pdfData?.bankName ? pdfData?.bankName : "-",
                        bold: true,
                        margin: [4, 0, 4, 0],
                      },
                    ],
                    [
                      { text: "IFSC Code", margin: [4, 0, 4, 0] },
                      { text: ":" },
                      {
                        text: pdfData?.bankIfsc ? pdfData?.bankIfsc : "-",
                        bold: true,
                        margin: [4, 0, 4, 0],
                      },
                    ],
                    [
                      { text: "A/C No", margin: [4, 0, 4, 0] },
                      { text: ":" },
                      {
                        text: pdfData?.bankAccNo ? pdfData?.bankAccNo : "-",
                        bold: true,
                        margin: [4, 0, 4, 0],
                      },
                    ],
                    [
                      { text: "SWIFT Code", margin: [4, 0, 4, 0] },
                      { text: ":" },
                      {
                        text: pdfData?.bankSwiftCode
                          ? pdfData?.bankSwiftCode
                          : "-",
                        bold: true,
                        margin: [4, 0, 4, 0],
                      },
                    ],
                  ],
                },
                layout: "noBorders",
              },
              // Narrations
              {
                table: {
                  widths: ["100%"],
                  body: [
                    [
                      {
                        text: pdfData?.narration ? pdfData?.narration : "",
                        margin: [4, 0, 4, 0],
                      },
                    ],
                  ],
                },
                layout: "noBorders",
                border: [true, false, true, true],
              },
              // Calc
              {},
            ],
            [
              //  amount in words
              {
                table: {
                  widths: ["15%", "2%", "83%"],
                  body: [
                    [
                      { text: "Amount in Words", margin: [4, 0, 4, 0] },
                      { text: ":" },
                      {
                        text: netAmountInWord,
                        bold: true,
                        margin: [4, 0, 4, 0],
                      },
                    ],
                  ],
                },
                layout: "noBorders",
                colSpan: 2,
              },
              {},
              // total amount
              {
                table: {
                  widths: ["50%", "50%"],
                  body: [
                    [
                      {
                        text: "Total Amount",
                        bold: true,
                        margin: [4, 0, 4, 0],
                      },
                      {
                        text: pdfData?.netAmount * Number(currencyRate),
                        alignment: "right",
                        bold: true,
                      },
                    ],
                    ...(isDueAmount
                      ? [
                          [
                            {
                              text: "Due Amount",
                              bold: true,
                              margin: [4, 0, 4, 0],
                            },
                            {
                              text:
                                Number(
                                  pdfData?.billTo?.ledgerSummary[0]?.closing
                                ) < 0
                                  ? Math.abs(
                                      Number(
                                        pdfData?.billTo?.ledgerSummary[0]
                                          ?.closing
                                      )
                                    ) + " DR"
                                  : Math.abs(
                                      Number(
                                        pdfData?.billTo?.ledgerSummary[0]
                                          ?.closing
                                      )
                                    ) + " CR",
                              alignment: "right",
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                  ],
                },
                layout: "noBorders",
              },
            ],
          ],
        },
      },
      ...hsnTaxTable,

      //   terms
      ...(await NewInvoiceTermsAndSign(isTerm, isSign, company, pdfData)),
    ];

    return newInvData;
  };

  for (let x = 0; x < invoiceCopyCount; x++) {
    const con = await createInvPdfData(x + 1);
    finalData.push(...JSON.parse(JSON.stringify(con)));
  }

  const docDefinition: TDocumentDefinitions = {
    images: {
      // logo: "https://chapter1.finance/logo.png",
    },
    pageMargins: [20, 20, 20, 30],
    pageSize: {
      width: 1296,
      height: 1800,
    },
    info: InvoicePdfInformation({
      title: pdfData?.invoiceNo + " " + pdfData?.invoiceDate,
    }),
    defaultStyle: InvoicePdfDefaultStyle,
    styles: InvoicePdfCustomStyle,
    footer: InvoicePdfFooter(invoiceCopyCount),
    // content: [
    //   // e-invoice data
    //   ...eInvoiceTableData,
    //   // title
    //   ...createInvoiceTitleArray(invoiceCopyCount),
    //   ...companyDetailsArray,
    //   //   address details
    //   // {table:{
    //   //   widths:["100%"],
    //   //   body:[
    //   //     [
    //   //       {
    //   //         image: 'https://www.chapter1.finance/logo.png',
    //   //         width: 150,
    //   //         height: 300,
    //   //         fit: [150, 300],
    //   //       }
    //   //     ]
    //   //   ]
    //   // }},

    //   {
    //     table: {
    //       widths: ["35%", "35%", "30%"],
    //       body: [
    //         [
    //           // bill to
    //           {
    //             margin: [4, 0, 4, 0],
    //             table: {
    //               widths: ["35%", "3%", "62%"],
    //               body: [
    //                 [
    //                   {
    //                     text: billToName,
    //                   },
    //                   {
    //                     text: ":",
    //                   },
    //                   {
    //                     text: TrimTextWithLength(
    //                       pdfData?.billTo?.billingName ? pdfData?.billTo?.billingName : "-",
    //                       65
    //                     ),
    //                     bold: true,
    //                   },
    //                 ],
    //                 [
    //                   {
    //                     text: "Address",
    //                   },
    //                   {
    //                     text: ":",
    //                   },
    //                   {
    //                     text: TrimTextWithLength(
    //                       PdfAddress({
    //                         address: pdfData?.billToAddress
    //                           ? pdfData?.billToAddress?.replace(/\n/g, " ")
    //                           : "",
    //                         city: pdfData?.billToCity
    //                           ? pdfData?.billToCity
    //                           : "",
    //                         state: pdfData?.billToState
    //                           ? pdfData?.billToState
    //                           : "",
    //                         pinCode: pdfData?.billToPincode
    //                           ? pdfData?.billToPincode
    //                           : "",
    //                       }),
    //                       106
    //                     ),
    //                     bold: true,
    //                   },
    //                 ],
    //                 ...(pdfData?.billTo?.phoneNumber ||
    //                 pdfData?.billTo?.AltPhoneNumber
    //                   ? [
    //                       [
    //                         {
    //                           text: "Mobile No",
    //                         },
    //                         {
    //                           text: ":",
    //                         },
    //                         {
    //                           text: pdfData?.billTo?.phoneNumber
    //                             ? pdfData?.billTo?.phoneNumber
    //                             : pdfData?.billTo?.AltPhoneNumber
    //                             ? pdfData?.billTo?.AltPhoneNumber
    //                             : "-",
    //                           bold: true,
    //                         },
    //                       ],
    //                     ]
    //                   : []),
    //                 ...(pdfData?.billTo?.email
    //                   ? [
    //                       [
    //                         {
    //                           text: "Email",
    //                         },
    //                         {
    //                           text: ":",
    //                         },
    //                         {
    //                           text: pdfData?.billTo?.email
    //                             ? pdfData?.billTo?.email
    //                             : "-",
    //                           bold: true,
    //                         },
    //                       ],
    //                     ]
    //                   : []),
    //                 ...(pdfData?.billTo?.gstNumber
    //                   ? [
    //                       [
    //                         {
    //                           text: "GSTIN",
    //                         },
    //                         {
    //                           text: ":",
    //                         },
    //                         {
    //                           text: pdfData?.billTo?.gstNumber
    //                             ? pdfData?.billTo?.gstNumber
    //                             : "-",
    //                           bold: true,
    //                         },
    //                       ],
    //                     ]
    //                   : []),
    //                 [
    //                   {
    //                     text: "Place of Supply",
    //                   },
    //                   {
    //                     text: ":",
    //                   },
    //                   {
    //                     text:
    //                       pdfData?.billToStateCode?.code +
    //                       " - " +
    //                       pdfData?.billToState,
    //                     bold: true,
    //                   },
    //                 ],
    //                 [
    //                   {
    //                     text: "Country",
    //                   },
    //                   {
    //                     text: ":",
    //                   },
    //                   {
    //                     text: pdfData?.billToCountry
    //                       ? pdfData?.billToCountry
    //                       : "India",
    //                     bold: true,
    //                   },
    //                 ],
    //                 ...(pdfData?.billTo?.msmeNumber && isMsMe
    //                   ? [
    //                       [
    //                         {
    //                           text: "MSME No",
    //                         },
    //                         {
    //                           text: ":",
    //                         },
    //                         {
    //                           text: pdfData?.billTo?.msmeNumber
    //                             ? pdfData?.billTo?.msmeNumber
    //                             : "-",
    //                           bold: true,
    //                         },
    //                       ],
    //                     ]
    //                   : []),
    //               ],
    //             },
    //             layout: "noBorders",
    //           },
    //           // ship to
    //           {
    //             margin: [4, 0, 4, 0],
    //             table: {
    //               widths: ["35%", "3%", "62%"],
    //               body: [
    //                 [
    //                   {
    //                     text: shipToName,
    //                   },
    //                   {
    //                     text: ":",
    //                   },
    //                   {
    //                     text: TrimTextWithLength(
    //                       pdfData?.shipTo?.billingName ? pdfData?.shipTo?.billingName : "-",
    //                       65
    //                     ),
    //                     bold: true,
    //                   },
    //                 ],
    //                 [
    //                   {
    //                     text: "Address",
    //                   },
    //                   {
    //                     text: ":",
    //                   },
    //                   {
    //                     text: TrimTextWithLength(
    //                       PdfAddress({
    //                         address: pdfData?.shipToAddress
    //                           ? pdfData?.shipToAddress?.replace(/\n/g, " ")
    //                           : "",
    //                         city: pdfData?.shipToCity
    //                           ? pdfData?.shipToCity
    //                           : "",
    //                         state: pdfData?.shipToState
    //                           ? pdfData?.shipToState
    //                           : "",
    //                         pinCode: pdfData?.shipToPincode
    //                           ? pdfData?.shipToPincode
    //                           : "",
    //                       }),
    //                       106
    //                     ),
    //                     bold: true,
    //                   },
    //                 ],
    //                 ...(pdfData?.shipTo?.phoneNumber ||
    //                 pdfData?.shipTo?.AltPhoneNumber
    //                   ? [
    //                       [
    //                         {
    //                           text: "Mobile No",
    //                         },
    //                         {
    //                           text: ":",
    //                         },
    //                         {
    //                           text: pdfData?.shipTo?.phoneNumber
    //                             ? pdfData?.shipTo?.phoneNumber
    //                             : pdfData?.shipTo?.AltPhoneNumber
    //                             ? pdfData?.shipTo?.AltPhoneNumber
    //                             : "-",
    //                           bold: true,
    //                         },
    //                       ],
    //                     ]
    //                   : []),
    //                 ...(pdfData?.shipTo?.email
    //                   ? [
    //                       [
    //                         {
    //                           text: "Email",
    //                         },
    //                         {
    //                           text: ":",
    //                         },
    //                         {
    //                           text: pdfData?.shipTo?.email
    //                             ? pdfData?.shipTo?.email
    //                             : "-",
    //                           bold: true,
    //                         },
    //                       ],
    //                     ]
    //                   : []),
    //                 ...(pdfData?.shipTo?.gstNumber
    //                   ? [
    //                       [
    //                         {
    //                           text: "GSTIN",
    //                         },
    //                         {
    //                           text: ":",
    //                         },
    //                         {
    //                           text: pdfData?.shipTo?.gstNumber
    //                             ? pdfData?.shipTo?.gstNumber
    //                             : "-",
    //                           bold: true,
    //                         },
    //                       ],
    //                     ]
    //                   : []),
    //                 [
    //                   {
    //                     text: "Place of Supply",
    //                   },
    //                   {
    //                     text: ":",
    //                   },
    //                   {
    //                     text:
    //                       pdfData?.shipToStateCode?.code +
    //                       " - " +
    //                       pdfData?.shipToState,
    //                     bold: true,
    //                   },
    //                 ],
    //                 [
    //                   {
    //                     text: "Country",
    //                   },
    //                   {
    //                     text: ":",
    //                   },
    //                   {
    //                     text: pdfData?.shipToCountry
    //                       ? pdfData?.shipToCountry
    //                       : "India",
    //                     bold: true,
    //                   },
    //                 ],
    //                 ...(pdfData?.shipTo?.msmeNumber && isMsMe
    //                   ? [
    //                       [
    //                         {
    //                           text: "MSME No",
    //                         },
    //                         {
    //                           text: ":",
    //                         },
    //                         {
    //                           text: pdfData?.shipTo?.msmeNumber
    //                             ? pdfData?.shipTo?.msmeNumber
    //                             : "-",
    //                           bold: true,
    //                         },
    //                       ],
    //                     ]
    //                   : []),
    //               ],
    //             },
    //             layout: "noBorders",
    //           },
    //           // invoice
    //           {
    //             margin: [4, 0, 4, 0],
    //             table: {
    //               widths: ["40%", "3%", "57%"],
    //               body: invoiceDataArray,
    //             },
    //             layout: "noBorders",
    //           },
    //         ],
    //       ],
    //     },
    //   },
    //   //   transport details
    //   ...transportDataArray,
    //   ...importExportTable,
    //   // with tax
    //   ...finalItemTable,
    //   //   bank details narration and amount calc
    //   {
    //     // style:"smaller",
    //     unbreakable: true,

    //     table: {
    //       widths: ["42%", "38%", "20%"],

    //       body: [
    //         [
    //           // bank details
    //           {
    //             table: {
    //               widths: ["100%"],
    //               body: [
    //                 [
    //                   {
    //                     text: "Bank Details",
    //                     bold: true,
    //                     margin: [4, 0, 4, 0],
    //                   },
    //                 ],
    //               ],
    //             },
    //             layout: "noBorders",
    //             border: [true, true, true, true],
    //           },
    //           // Narrations
    //           {
    //             table: {
    //               widths: ["100%"],
    //               body: [
    //                 [
    //                   {
    //                     text: "Narration/Note",
    //                     bold: true,
    //                     margin: [4, 0, 4, 0],
    //                   },
    //                 ],
    //               ],
    //             },
    //             layout: "noBorders",
    //             border: [true, true, true, true],
    //           },
    //           // Calc
    //           {
    //             table: {
    //               widths: ["50%", "50%"],
    //               body: calTableData?.length > 0 ? calTableData : [[" ", " "]],
    //             },
    //             layout: "noBorders",
    //             border: [true, true, true, false],
    //             rowSpan: 2,
    //           },
    //         ],
    //         [
    //           // bank details
    //           {
    //             table: {
    //               widths: ["30%", "3%", "67%"],
    //               body: [
    //                 [
    //                   { text: "A/C Holder Name", margin: [4, 0, 4, 0] },
    //                   { text: ":" },
    //                   {
    //                     text: pdfData?.bankAccHolderName
    //                       ? pdfData?.bankAccHolderName
    //                       : "-",
    //                     bold: true,
    //                     margin: [4, 0, 4, 0],
    //                   },
    //                 ],
    //                 [
    //                   { text: "Bank Name", margin: [4, 0, 4, 0] },
    //                   { text: ":" },
    //                   {
    //                     text: pdfData?.bankName ? pdfData?.bankName : "-",
    //                     bold: true,
    //                     margin: [4, 0, 4, 0],
    //                   },
    //                 ],
    //                 [
    //                   { text: "IFSC Code", margin: [4, 0, 4, 0] },
    //                   { text: ":" },
    //                   {
    //                     text: pdfData?.bankIfsc ? pdfData?.bankIfsc : "-",
    //                     bold: true,
    //                     margin: [4, 0, 4, 0],
    //                   },
    //                 ],
    //                 [
    //                   { text: "A/C No", margin: [4, 0, 4, 0] },
    //                   { text: ":" },
    //                   {
    //                     text: pdfData?.bankAccNo ? pdfData?.bankAccNo : "-",
    //                     bold: true,
    //                     margin: [4, 0, 4, 0],
    //                   },
    //                 ],
    //                 [
    //                   { text: "SWIFT Code", margin: [4, 0, 4, 0] },
    //                   { text: ":" },
    //                   {
    //                     text: pdfData?.bankSwiftCode
    //                       ? pdfData?.bankSwiftCode
    //                       : "-",
    //                     bold: true,
    //                     margin: [4, 0, 4, 0],
    //                   },
    //                 ],
    //               ],
    //             },
    //             layout: "noBorders",
    //           },
    //           // Narrations
    //           {
    //             table: {
    //               widths: ["100%"],
    //               body: [
    //                 [
    //                   {
    //                     text: pdfData?.narration ? pdfData?.narration : "",
    //                     margin: [4, 0, 4, 0],
    //                   },
    //                 ],
    //               ],
    //             },
    //             layout: "noBorders",
    //             border: [true, false, true, true],
    //           },
    //           // Calc
    //           {},
    //         ],
    //         [
    //           //  amount in words
    //           {
    //             table: {
    //               widths: ["15%", "2%", "83%"],
    //               body: [
    //                 [
    //                   { text: "Amount in Words", margin: [4, 0, 4, 0] },
    //                   { text: ":" },
    //                   {
    //                     text: netAmountInWord,
    //                     bold: true,
    //                     margin: [4, 0, 4, 0],
    //                   },
    //                 ],
    //               ],
    //             },
    //             layout: "noBorders",
    //             colSpan: 2,
    //           },
    //           {},
    //           // total amount
    //           {
    //             table: {
    //               widths: ["50%", "50%"],
    //               body: [
    //                 [
    //                   {
    //                     text: "Total Amount",
    //                     bold: true,
    //                     margin: [4, 0, 4, 0],
    //                   },
    //                   {
    //                     text: pdfData?.netAmount * Number(currencyRate),
    //                     alignment: "right",
    //                     bold: true,
    //                   },
    //                 ],
    //                 ...(isDueAmount
    //                   ? [
    //                       [
    //                         {
    //                           text: "Due Amount",
    //                           bold: true,
    //                           margin: [4, 0, 4, 0],
    //                         },
    //                         {
    //                           text:
    //                             Number(
    //                               pdfData?.billTo?.ledgerSummary[0]?.closing
    //                             ) < 0
    //                               ? Math.abs(
    //                                   Number(
    //                                     pdfData?.billTo?.ledgerSummary[0]
    //                                       ?.closing
    //                                   )
    //                                 ) + " DR"
    //                               : Math.abs(
    //                                   Number(
    //                                     pdfData?.billTo?.ledgerSummary[0]
    //                                       ?.closing
    //                                   )
    //                                 ) + " CR",
    //                           alignment: "right",
    //                           bold: true,
    //                         },
    //                       ],
    //                     ]
    //                   : []),
    //               ],
    //             },
    //             layout: "noBorders",
    //           },
    //         ],
    //       ],
    //     },
    //   },
    //   ...hsnTaxTable,

    //   //   terms
    //   ...(await NewInvoiceTermsAndSign(isTerm, isSign, company, pdfData)),
    //   {
    //     pageBreak:"after"
    //   }
    // ],
    content: [...finalData],
  };
  return docDefinition;
};
