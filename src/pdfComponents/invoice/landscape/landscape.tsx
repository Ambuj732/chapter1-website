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
  TrimTextWithLength,
} from "@/pdfComponents/invoiceUtils";
import { CurrencyData } from "@/static_data/Statics";
import { CountryCode } from "@/type/interfaces";
import { TDocumentDefinitions } from "pdfmake/interfaces";
export const SalesPurchaseLandscapePdf = async ({
  pdfData,
  isCurrencyRate = false,
}: {
  pdfData: any;
  isCurrencyRate: boolean;
}) => {
  configurePdfMakeFonts();
  let pdfLines = 0;
  const setting = pdfData?.settings;
  const company = pdfData?.company;
  const isDueAmount = setting?.isDueAmount;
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
  const isImportExport =
    pdfData?.Estimation == "Export Sales Invoice" ||
    pdfData?.Estimation == "Import Purchase Invoice"
      ? true
      : false;
  const isIgst = pdfData.billTo.state !== company.state;
  const isAcc = ["ACCOUNT", "IMPEXP_ACC"].includes(pdfData?.invoiceType);
  const iGSTTotal = Number(pdfData?.igstAmount) || 0;
  const cGSTTotal = Number(pdfData?.cgstAmount) || 0;
  const sGSTTotal = Number(pdfData?.sgstAmount) || 0;
  const cessTotal = Number(pdfData?.cessAmount) || 0;
  const tcsAmount = Number(pdfData?.tcsAmount) || 0;
  const tdsAmount = Number(pdfData?.tdsAmount) || 0;
  const eWayBillNo = pdfData?.ewayBillNo ?? "";
  const eWayBillDate = pdfData?.ewayBillDate ?? "";
  const eInvoiceData = pdfData?.eInvoiceData;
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
  const roundOffAmount =
    roundToTwo(Number(pdfData?.roundOffAmount) * Number(currencyRate)) || 0;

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

  let companyDetailsArray: any = [];
  // e-invoice data
  let eInvoiceTableData: any = [];
  if (eInvoiceData) {
    pdfLines = pdfLines + 5;
    eInvoiceTableData = await EInvoicePdfTable({
      eInvoiceData: eInvoiceData,
    });
  }
  if (isDueAmount) {
    pdfLines = pdfLines + 1;
  }

  const getInvColumnData = (copyIndex: number) => {
    const colData = [
      {
        text: copyIndex === 1 ? "√" : "",
        alignment: "center",
      },
      { text: "Original", border: [] },
    ];
    let widths = ["92%", "8%"];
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
        widths = ["85%", "15%"];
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
        widths = ["80%", "20%"];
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
  // invoice company details set
  // -----if logo and qr both available
  if (isLogo && isQrCode) {
    pdfLines = pdfLines + 7;
    companyDetailsArray = [
      {
        style: "bigger",
        margin: [-5, -3, -5, -3],
        table: {
          widths: ["10%", "40%", "40%", "10%"],
          body: [
            [
              {
                image: pdfData?.company?.logo || "logo",
                height: 125,
                width: 125,
                // alignment: "center",
                margin: [0, 5, 0, 0],
                rowSpan: 5,
              },
              {
                text: TrimTextWithLength(pdfData?.company?.printName, 80),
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

                fit: 120,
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
                  310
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
                        { text: pdfData?.company?.msme, bold: true },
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
                      colSpan: 2,
                      border: [true, false, false, false],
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
        margin: [-5, -3, -5, -3],
        table: {
          widths: ["10%", "45%", "45%"],
          body: [
            [
              {
                image: pdfData?.company?.logo || "logo",
                height: 125,
                width: 125,
                // alignment: "center",
                margin: [0, 5, 0, 0],
                rowSpan: 5,
              },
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
                        { text: pdfData?.company?.msme, bold: true },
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
                      colSpan: 2,
                      border: [true, false, true, false],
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
        margin: [-5, -3, -5, -3],
        table: {
          widths: ["45%", "45%", "10%"],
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
              {
                qr: `upi://pay?pa=${qrCodeString}&am=${
                  Number(pdfData?.netAmount) * Number(currencyRate)
                }&cu=INR`,
                rowSpan: 5,

                fit: 120,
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
                  330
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
                        { text: pdfData?.company?.msme, bold: true },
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
                      colSpan: 2,
                      border: [true, false, false, false],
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
    const msMeCount = pdfData?.company?.msme && isMsMe ? 1 : 0;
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
        380
      ),
      190
    );
    const emailPhoneCount =
      pdfData?.company?.email ||
      pdfData?.company?.phoneNumber ||
      pdfData?.company?.AltPhoneNumber
        ? 1
        : 0;
    const GstCount =
      pdfData?.company?.gstNo || pdfData?.company?.pancard ? 1 : 0;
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
        margin: [-5, -3, -5, -3],
        table: {
          widths: ["50%", "50%"],
          body: [
            [
              {
                text: TrimTextWithLength(pdfData?.company?.printName, 95),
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
                  380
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
                        { text: pdfData?.company?.msme, bold: true },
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
                      colSpan: 2,
                      border: [true, false, true, false],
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
        ? calculateLines(TrimTextWithLength(item?.remark, 135), 67)
        : 0;
    const accItemWithTax =
      isAcc && isTax
        ? calculateLines(TrimTextWithLength(item?.remark, 140), 140)
        : 0;
    const accItemWithoutTax =
      isAcc && !isTax
        ? calculateLines(TrimTextWithLength(item?.remark, 155), 155)
        : 0;
    const itemNameRowCount = 1;
    const remarkRowCount = isItemRemark
      ? itemWithTax + itemWithoutTax + accItemWithTax + accItemWithoutTax
      : 0;
    const totalItemRow = itemNameRowCount + remarkRowCount;
    pdfLines = pdfLines + totalItemRow;
    const isAltUom = item?.altUom ? item.uom !== item?.altUom : false;
    const itemTaxArray = [
      {
        text: index + 1,
        alignment: "center",
        bold: true,
        border: [true, false, true, false],
      },
      {
        text: [
          { text: TrimTextWithLength(item?.name, 90), bold: true },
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
        alignment: "center",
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
        alignment: "center",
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
          { text: TrimTextWithLength(item?.name, 130), bold: true },
          {
            text: `${
              isItemRemark ? "\n" + TrimTextWithLength(item?.remark, 140) : ""
            }`,
          },
        ],
        margin: [4, 0, 4, 0],
        border: [true, false, true, false],
      },
      {
        text: item?.hsn,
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
        text: roundToTwo(parseFloat(item?.total || 0) * Number(currencyRate)),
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
          {
            text: TrimTextWithLength(item?.name, 145),
            bold: true,
          },
          {
            text: `${
              isItemRemark ? "\n" + TrimTextWithLength(item?.remark, 155) : ""
            }`,
          },
        ],
        margin: [4, 0, 4, 0],
        border: [true, false, true, false],
      },
      {
        text: item?.hsn,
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
        text: roundToTwo(
          (item?.total - item?.discountAmount || 0) * Number(currencyRate)
        ),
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
        text: `Add : ${TrimTextWithLength(item?.name, 60)} ${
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
        text: `Add : ${TrimTextWithLength(item?.name, 80)} ${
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
        text: `Add : ${TrimTextWithLength(item?.name, 90)} ${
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
      { text: item?.hsn, bold: true, alignment: "center" },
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
          (Number(item?.totalTaxable || 0) +
            Number(item?.totalIGstAmount || 0)) *
            Number(currencyRate)
        ),
        bold: true,
        alignment: "right",
      },
    ];
    tempCSGstHSNArray.push(hsnCSgstItemDataArray);
    tempIGstHSNArray.push(hsnIgstItemDataArray);
  });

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
    ...(isTransport && pdfData?.transport?.name
      ? [
          [
            {
              text: "Transport",
            },
            {
              text: ":",
            },
            {
              text: pdfData?.transport?.name ? pdfData?.transport?.name : "-",
              bold: true,
            },
          ],
        ]
      : []),
    ...(isTransport && pdfData?.vehicleNo
      ? [
          [
            {
              text: "Vehicle No",
            },
            {
              text: ":",
            },
            {
              text: pdfData?.vehicleNo ? pdfData?.vehicleNo : "-",
              bold: true,
            },
          ],
        ]
      : []),
    ...(isTransport && pdfData?.transportMode
      ? [
          [
            {
              text: "Transport Mode",
            },
            {
              text: ":",
            },
            {
              text: pdfData?.transportMode ? pdfData?.transportMode : "-",
              bold: true,
            },
          ],
        ]
      : []),
    ...(isTransport && pdfData?.lrNo
      ? [
          [
            {
              text: "LR No",
            },
            {
              text: ":",
            },
            {
              text: pdfData?.lrNo ? pdfData?.lrNo : "-",
              bold: true,
            },
          ],
        ]
      : []),
    ...(isTransport && pdfData?.lrDate
      ? [
          [
            {
              text: "LR Date",
            },
            {
              text: ":",
            },
            {
              text: pdfData?.lrDate ? pdfData?.lrDate : "-",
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
  let hsnTaxTable: any = [{}];
  let hsnTableRowCount = 0;

  if (isTaxTable) {
    hsnTableRowCount = 2 + tempIGstHSNArray?.length;
    if (isIgst) {
      hsnTaxTable = [
        {
          margin: [-5, -3, -5, -3],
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
          rowSpan: 2,
        },
      ];
    } else {
      hsnTaxTable = [
        {
          margin: [-5, -3, -5, -3],
          table: {
            widths: ["20%", "10%", "17%", "10%", "17%", "26%"],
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
          rowSpan: 2,
        },
      ];
    }
  }

  let finalCalcTable: any = [];
  if (isTaxTable) {
    finalCalcTable = [
      {
        unbreakable: true,
        table: {
          widths: ["49%", "31%", "20%"],
          body: [
            //   narration
            [
              ...hsnTaxTable,
              {
                margin: [-5, -3, -4.5, -3],
                table: {
                  widths: ["100%"],
                  body: [
                    [
                      {
                        text: "Narration/Note:",
                        bold: true,
                        margin: [4, 0, 4, 0],
                      },
                    ],
                  ],
                },
              },
              {
                layout: "noBorders",
                table: {
                  widths: ["50%", "50%"],
                  body: calTableData?.length > 0 ? calTableData : [[" ", " "]],
                },
                rowSpan: 2,
              },
            ],
            [
              {},
              {
                text: pdfData?.narration ? pdfData?.narration : "",
                margin: [4, 0, 4, 0],
              },
              {},
            ],
            //   total amount
            [
              {
                colSpan: 2,
                margin: [4, 0, 4, 0],
                table: {
                  widths: ["10%", "90%"],
                  body: [
                    [
                      {
                        text: "Amount In Words:",
                      },
                      {
                        text: netAmountInWord,
                        bold: true,
                      },
                    ],
                  ],
                },
                layout: "noBorders",
              },
              {},
              {
                table: {
                  widths: ["50%", "50%"],
                  body: [
                    [
                      {
                        text: "Total asdfasdAmount",
                        bold: true,
                        margin: [4, 0, 4, 0],
                      },
                      {
                        text: pdfData?.netAmount * Number(currencyRate),
                        bold: true,
                        alignment: "right",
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
    ];
  } else {
    finalCalcTable = [
      {
        unbreakable: true,
        table: {
          widths: ["80%", "20%"],
          body: [
            //   narration
            [
              {
                text: `Narration/Note : ${
                  pdfData?.narration ? pdfData?.narration : ""
                }`,
                bold: true,
                margin: [4, 0, 4, 0],
              },
              {
                layout: "noBorders",
                table: {
                  widths: ["50%", "50%"],
                  body: calTableData?.length > 0 ? calTableData : [[" ", " "]],
                },
              },
            ],
            //   total amount
            [
              {
                margin: [4, 0, 4, 0],
                table: {
                  widths: ["10%", "90%"],
                  body: [
                    [
                      {
                        text: "Amount In Words:",
                      },
                      {
                        text: netAmountInWord,
                        bold: true,
                      },
                    ],
                  ],
                },
                layout: "noBorders",
              },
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
                        bold: true,
                        alignment: "right",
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
    ];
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
    pdfSingleLineLength: 67,
    nameLength: 67,
    addressLength: 180,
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
  pdfLines = pdfLines + Math.max(hsnTableRowCount, otherCalcRow) + 1; //+1 for amount is words and total amount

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
  if (pdfLines < 50) {
    tempEmptyItemArray = addEmptyItemDataArray({
      isTax: isTax,
      pdfLines: pdfLines,
      totalLines: 50,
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

  let finalData = [];

  const createInvPdfData = async (invCount: number) => {
    const newInvData = [
      // title
      ...createInvoiceTitleArray(invCount),
      // e invoice data
      ...eInvoiceTableData,
      // new pdf top
      {
        table: {
          widths: ["80%", "20%"],
          body: [
            [
              ...companyDetailsArray,
              {
                margin: [4, 0, 4, 0],
                table: {
                  widths: ["35%", "3%", "62%"],
                  body: invoiceDataArray,
                },
                layout: "noBorders",
                rowSpan: 2,
              },
            ],
            [
              {
                margin: [0, -3, 0, -3],
                table: {
                  widths: ["50%", "50%"],
                  body: [
                    [
                      // bill to
                      {
                        border: [false, false, true, false],
                        table: {
                          widths: ["20%", "3%", "77%"],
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
                                  pdfData?.billTo?.billingName
                                    ? pdfData?.billTo?.billingName
                                    : "-",
                                  70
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
                                      ? pdfData?.billToAddress?.replace(
                                          /\n/g,
                                          " "
                                        )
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
                                  180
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
                        table: {
                          widths: ["20%", "3%", "77%"],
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
                                  pdfData?.shipTo?.billingName
                                    ? pdfData?.shipTo?.billingName
                                    : "-",
                                  70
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
                                      ? pdfData?.shipToAddress?.replace(
                                          /\n/g,
                                          " "
                                        )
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
                                  180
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
                        border: [true, false, false, false],
                      },
                    ],
                  ],
                },
              },
              {},
            ],
          ],
        },
      },
      ...importExportTable,
      // item table data
      ...finalItemTable,
      // tax amount calc sgst cgst
      ...finalCalcTable,

      //   bank
      {
        unbreakable: true,
        table: {
          widths: ["7%", "27%", "27%", "13%", "13%", "13%"],
          body: [
            [
              {
                text: "Bank Details:",
                bold: true,
                margin: [4, 0, 4, 0],
              },
              {
                text: [
                  "A/C Holder Name: ",
                  {
                    text: pdfData?.bankAccHolderName
                      ? pdfData?.bankAccHolderName
                      : "-",
                    bold: true,
                  },
                ],
                margin: [4, 0, 4, 0],
              },
              {
                text: `Bank Name : ${
                  pdfData?.bankName ? pdfData?.bankName : "-"
                }`,
                margin: [4, 0, 4, 0],
              },
              {
                text: `A/C No : ${
                  pdfData?.bankAccNo ? pdfData?.bankAccNo : "-"
                }`,
                margin: [4, 0, 4, 0],
              },
              {
                text: `IFSC Code : ${
                  pdfData?.bankIfsc ? pdfData?.bankIfsc : "-"
                }`,
                margin: [4, 0, 4, 0],
              },
              {
                text: `SWIFT Code : ${
                  pdfData?.bankSwiftCode ? pdfData?.bankSwiftCode : "-"
                }`,
                margin: [4, 0, 4, 0],
              },
            ],
          ],
        },
      },
      // terms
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
      logo: "https://www.chapter1.finance/og.png",
    },
    pageMargins: [20, 20, 20, 30],
    pageSize: {
      width: 1800,
      height: 1296,
    },
    pageOrientation: "landscape",
    info: InvoicePdfInformation({
      title: pdfData?.invoiceNo + " " + pdfData?.invoiceDate,
    }),
    defaultStyle: InvoicePdfDefaultStyle,
    styles: InvoicePdfCustomStyle,
    footer: InvoicePdfFooter(invoiceCopyCount),
    // content: [
    //   // title
    //   ...createInvoiceTitleArray(1),
    //   // e invoice data
    //   ...eInvoiceTableData,
    //   // new pdf top
    //   {
    //     table: {
    //       widths: ["80%", "20%"],
    //       body: [
    //         [
    //           ...companyDetailsArray,
    //           {
    //             margin: [4, 0, 4, 0],
    //             table: {
    //               widths: ["35%", "3%", "62%"],
    //               body: invoiceDataArray,
    //             },
    //             layout: "noBorders",
    //             rowSpan: 2,
    //           },
    //         ],
    //         [
    //           {
    //             margin: [0, -3, 0, -3],
    //             table: {
    //               widths: ["50%", "50%"],
    //               body: [
    //                 [
    //                   // bill to
    //                   {
    //                     border: [false, false, true, false],
    //                     table: {
    //                       widths: ["20%", "3%", "77%"],
    //                       body: [
    //                         [
    //                           {
    //                             text: billToName,
    //                           },
    //                           {
    //                             text: ":",
    //                           },
    //                           {
    //                             text: TrimTextWithLength(
    //                               pdfData?.billTo?.billingName
    //                                 ? pdfData?.billTo?.billingName
    //                                 : "-",
    //                               70
    //                             ),
    //                             bold: true,
    //                           },
    //                         ],
    //                         [
    //                           {
    //                             text: "Address",
    //                           },
    //                           {
    //                             text: ":",
    //                           },
    //                           {
    //                             text: TrimTextWithLength(
    //                               PdfAddress({
    //                                 address: pdfData?.billToAddress
    //                                   ? pdfData?.billToAddress?.replace(
    //                                       /\n/g,
    //                                       " "
    //                                     )
    //                                   : "",
    //                                 city: pdfData?.billToCity
    //                                   ? pdfData?.billToCity
    //                                   : "",
    //                                 state: pdfData?.billToState
    //                                   ? pdfData?.billToState
    //                                   : "",
    //                                 pinCode: pdfData?.billToPincode
    //                                   ? pdfData?.billToPincode
    //                                   : "",
    //                               }),
    //                               180
    //                             ),
    //                             bold: true,
    //                           },
    //                         ],
    //                         ...(pdfData?.billTo?.phoneNumber ||
    //                         pdfData?.billTo?.AltPhoneNumber
    //                           ? [
    //                               [
    //                                 {
    //                                   text: "Mobile No",
    //                                 },
    //                                 {
    //                                   text: ":",
    //                                 },
    //                                 {
    //                                   text: pdfData?.billTo?.phoneNumber
    //                                     ? pdfData?.billTo?.phoneNumber
    //                                     : pdfData?.billTo?.AltPhoneNumber
    //                                     ? pdfData?.billTo?.AltPhoneNumber
    //                                     : "-",
    //                                   bold: true,
    //                                 },
    //                               ],
    //                             ]
    //                           : []),
    //                         ...(pdfData?.billTo?.email
    //                           ? [
    //                               [
    //                                 {
    //                                   text: "Email",
    //                                 },
    //                                 {
    //                                   text: ":",
    //                                 },
    //                                 {
    //                                   text: pdfData?.billTo?.email
    //                                     ? pdfData?.billTo?.email
    //                                     : "-",
    //                                   bold: true,
    //                                 },
    //                               ],
    //                             ]
    //                           : []),
    //                         ...(pdfData?.billTo?.gstNumber
    //                           ? [
    //                               [
    //                                 {
    //                                   text: "GSTIN",
    //                                 },
    //                                 {
    //                                   text: ":",
    //                                 },
    //                                 {
    //                                   text: pdfData?.billTo?.gstNumber
    //                                     ? pdfData?.billTo?.gstNumber
    //                                     : "-",
    //                                   bold: true,
    //                                 },
    //                               ],
    //                             ]
    //                           : []),
    //                         [
    //                           {
    //                             text: "Place of Supply",
    //                           },
    //                           {
    //                             text: ":",
    //                           },
    //                           {
    //                             text:
    //                               pdfData?.billToStateCode?.code +
    //                               " - " +
    //                               pdfData?.billToState,
    //                             bold: true,
    //                           },
    //                         ],
    //                         [
    //                           {
    //                             text: "Country",
    //                           },
    //                           {
    //                             text: ":",
    //                           },
    //                           {
    //                             text: pdfData?.billToCountry
    //                               ? pdfData?.billToCountry
    //                               : "India",
    //                             bold: true,
    //                           },
    //                         ],
    //                         ...(pdfData?.billTo?.msmeNumber && isMsMe
    //                           ? [
    //                               [
    //                                 {
    //                                   text: "MSME No",
    //                                 },
    //                                 {
    //                                   text: ":",
    //                                 },
    //                                 {
    //                                   text: pdfData?.billTo?.msmeNumber
    //                                     ? pdfData?.billTo?.msmeNumber
    //                                     : "-",
    //                                   bold: true,
    //                                 },
    //                               ],
    //                             ]
    //                           : []),
    //                       ],
    //                     },
    //                     layout: "noBorders",
    //                   },
    //                   // ship to
    //                   {
    //                     table: {
    //                       widths: ["20%", "3%", "77%"],
    //                       body: [
    //                         [
    //                           {
    //                             text: shipToName,
    //                           },
    //                           {
    //                             text: ":",
    //                           },
    //                           {
    //                             text: TrimTextWithLength(
    //                               pdfData?.shipTo?.billingName
    //                                 ? pdfData?.shipTo?.billingName
    //                                 : "-",
    //                               70
    //                             ),
    //                             bold: true,
    //                           },
    //                         ],
    //                         [
    //                           {
    //                             text: "Address",
    //                           },
    //                           {
    //                             text: ":",
    //                           },
    //                           {
    //                             text: TrimTextWithLength(
    //                               PdfAddress({
    //                                 address: pdfData?.shipToAddress
    //                                   ? pdfData?.shipToAddress?.replace(
    //                                       /\n/g,
    //                                       " "
    //                                     )
    //                                   : "",
    //                                 city: pdfData?.shipToCity
    //                                   ? pdfData?.shipToCity
    //                                   : "",
    //                                 state: pdfData?.shipToState
    //                                   ? pdfData?.shipToState
    //                                   : "",
    //                                 pinCode: pdfData?.shipToPincode
    //                                   ? pdfData?.shipToPincode
    //                                   : "",
    //                               }),
    //                               180
    //                             ),
    //                             bold: true,
    //                           },
    //                         ],
    //                         ...(pdfData?.shipTo?.phoneNumber ||
    //                         pdfData?.shipTo?.AltPhoneNumber
    //                           ? [
    //                               [
    //                                 {
    //                                   text: "Mobile No",
    //                                 },
    //                                 {
    //                                   text: ":",
    //                                 },
    //                                 {
    //                                   text: pdfData?.shipTo?.phoneNumber
    //                                     ? pdfData?.shipTo?.phoneNumber
    //                                     : pdfData?.shipTo?.AltPhoneNumber
    //                                     ? pdfData?.shipTo?.AltPhoneNumber
    //                                     : "-",
    //                                   bold: true,
    //                                 },
    //                               ],
    //                             ]
    //                           : []),
    //                         ...(pdfData?.shipTo?.email
    //                           ? [
    //                               [
    //                                 {
    //                                   text: "Email",
    //                                 },
    //                                 {
    //                                   text: ":",
    //                                 },
    //                                 {
    //                                   text: pdfData?.shipTo?.email
    //                                     ? pdfData?.shipTo?.email
    //                                     : "-",
    //                                   bold: true,
    //                                 },
    //                               ],
    //                             ]
    //                           : []),
    //                         ...(pdfData?.shipTo?.gstNumber
    //                           ? [
    //                               [
    //                                 {
    //                                   text: "GSTIN",
    //                                 },
    //                                 {
    //                                   text: ":",
    //                                 },
    //                                 {
    //                                   text: pdfData?.shipTo?.gstNumber
    //                                     ? pdfData?.shipTo?.gstNumber
    //                                     : "-",
    //                                   bold: true,
    //                                 },
    //                               ],
    //                             ]
    //                           : []),
    //                         [
    //                           {
    //                             text: "Place of Supply",
    //                           },
    //                           {
    //                             text: ":",
    //                           },
    //                           {
    //                             text:
    //                               pdfData?.shipToStateCode?.code +
    //                               " - " +
    //                               pdfData?.shipToState,
    //                             bold: true,
    //                           },
    //                         ],
    //                         [
    //                           {
    //                             text: "Country",
    //                           },
    //                           {
    //                             text: ":",
    //                           },
    //                           {
    //                             text: pdfData?.shipToCountry
    //                               ? pdfData?.shipToCountry
    //                               : "India",
    //                             bold: true,
    //                           },
    //                         ],
    //                         ...(pdfData?.shipTo?.msmeNumber && isMsMe
    //                           ? [
    //                               [
    //                                 {
    //                                   text: "MSME No",
    //                                 },
    //                                 {
    //                                   text: ":",
    //                                 },
    //                                 {
    //                                   text: pdfData?.shipTo?.msmeNumber
    //                                     ? pdfData?.shipTo?.msmeNumber
    //                                     : "-",
    //                                   bold: true,
    //                                 },
    //                               ],
    //                             ]
    //                           : []),
    //                       ],
    //                     },
    //                     layout: "noBorders",
    //                     border: [true, false, false, false],
    //                   },
    //                 ],
    //               ],
    //             },
    //           },
    //           {},
    //         ],
    //       ],
    //     },
    //   },
    //   ...importExportTable,
    //   // item table data
    //   ...finalItemTable,
    //   // tax amount calc sgst cgst
    //   ...finalCalcTable,

    //   //   bank
    //   {
    //     unbreakable: true,
    //     table: {
    //       widths: ["7%", "27%", "27%", "13%", "13%", "13%"],
    //       body: [
    //         [
    //           {
    //             text: "Bank Details:",
    //             bold: true,
    //             margin: [4, 0, 4, 0],
    //           },
    //           {
    //             text: [
    //               "A/C Holder Name: ",
    //               {
    //                 text: pdfData?.bankAccHolderName
    //                   ? pdfData?.bankAccHolderName
    //                   : "-",
    //                 bold: true,
    //               },
    //             ],
    //             margin: [4, 0, 4, 0],
    //           },
    //           {
    //             text: `Bank Name : ${
    //               pdfData?.bankName ? pdfData?.bankName : "-"
    //             }`,
    //             margin: [4, 0, 4, 0],
    //           },
    //           {
    //             text: `A/C No : ${
    //               pdfData?.bankAccNo ? pdfData?.bankAccNo : "-"
    //             }`,
    //             margin: [4, 0, 4, 0],
    //           },
    //           {
    //             text: `IFSC Code : ${
    //               pdfData?.bankIfsc ? pdfData?.bankIfsc : "-"
    //             }`,
    //             margin: [4, 0, 4, 0],
    //           },
    //           {
    //             text: `SWIFT Code : ${
    //               pdfData?.bankSwiftCode ? pdfData?.bankSwiftCode : "-"
    //             }`,
    //             margin: [4, 0, 4, 0],
    //           },
    //         ],
    //       ],
    //     },
    //   },
    //   // terms
    //   ...(await NewInvoiceTermsAndSign(isTerm, isSign, company, pdfData)),
    // ],
    content: [...finalData],
  };
  return docDefinition;
};
