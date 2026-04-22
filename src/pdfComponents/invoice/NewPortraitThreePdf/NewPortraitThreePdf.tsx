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
  tableLayoutDesign,
  TrimTextWithLength
} from "@/pdfComponents/invoiceUtils";
import { CurrencyData } from "@/static_data/Statics";
import { CountryCode } from "@/type/interfaces";
import {
  Content,
  ContentTable,
  TDocumentDefinitions
} from "pdfmake/interfaces";

export const NewPortraitThreePdf = async ({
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
      },
      {
        text: item?.hsn,
        alignment: "right",
        bold: true,
      },
      {
        text: isAltUom ? item?.altQty : item?.qty,
        alignment: "right",
        bold: true,
      },
      {
        text: isAltUom ? item?.altUom : item.uom,
        alignment: "center",
        bold: true,
      },
      {
        text: roundToTwo(parseFloat(item?.rate || 0) * Number(currencyRate)),
        alignment: "right",
        bold: true,
      },
      {
        text: `${item?.igst} %`,
        alignment: "right",
        bold: true,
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
      },
      {
        text: roundToTwo((item?.total || 0) * Number(currencyRate)),
        alignment: "right",
        bold: true,
      },
    ];
    const itemWithoutTaxArray = [
      {
        text: index + 1,
        alignment: "center",
        bold: true,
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
      },
      {
        text: item?.hsn,
        alignment: "right",
        bold: true,
      },
      {
        text: isAltUom ? item?.altQty : item?.qty,
        alignment: "right",
        bold: true,
      },
      {
        text: isAltUom ? item?.altUom : item.uom,
        alignment: "center",
        bold: true,
      },
      {
        text: roundToTwo(parseFloat(item?.rate || 0) * Number(currencyRate)),
        alignment: "right",
        bold: true,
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
      },
      {
        text: roundToTwo((item?.total || 0) * Number(currencyRate)),
        alignment: "right",
        bold: true,
      },
    ];
    const accItemTaxArray = [
      {
        text: index + 1,
        alignment: "center",
        bold: true,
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
      },
      {
        text: item?.hsn,
        alignment: "right",
        bold: true,
      },
      {
        text: roundToTwo(parseFloat(item?.rate || 0) * Number(currencyRate)),
        alignment: "right",
        bold: true,
      },
      {
        text: `${item?.igst} %`,
        alignment: "right",
        bold: true,
      },
      {
        text: roundToTwo((item?.total || 0) * Number(currencyRate)),
        alignment: "right",
        bold: true,
      },
    ];
    const accItemWithoutTaxArray = [
      {
        text: index + 1,
        alignment: "center",
        bold: true,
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
      },
      {
        text: item?.hsn,
        alignment: "right",
        bold: true,
      },
      {
        text: roundToTwo(parseFloat(item?.rate || 0) * Number(currencyRate)),
        alignment: "right",
        bold: true,
      },
      {
        text: roundToTwo((item?.total || 0) * Number(currencyRate)),
        alignment: "right",
        bold: true,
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
      { text: "" },
      {
        text: `Add : ${TrimTextWithLength(item?.name, 40)} ${
          item?.rateType == "FIXED" ? "" : "(" + item?.rate + "%" + ")"
        }`,
        alignment: "right",
        bold: true,
      },
      { text: "" },
      { text: "" },
      { text: "" },
      { text: "" },
      {
        text: roundToTwo(
          parseFloat(item?.igstAmount || 0) * Number(currencyRate)
        ),

        alignment: "right",
        bold: true,
      },
      { text: "" },
      {
        text: roundToTwo(
          parseFloat(item?.taxableAmount || 0) * Number(currencyRate)
        ),

        alignment: "right",
        bold: true,
      },
    ];
    const additionalItemWithoutTaxDataArray = [
      { text: "" },
      {
        text: `Add : ${TrimTextWithLength(item?.name, 50)} ${
          item?.rateType == "FIXED" ? "" : "(" + item?.rate + "%" + ")"
        }`,

        alignment: "right",
        bold: true,
      },
      { text: "" },
      { text: "" },
      { text: "" },
      { text: "" },
      { text: "" },
      {
        text: roundToTwo(
          parseFloat(item?.taxableAmount || 0) * Number(currencyRate)
        ),
        alignment: "right",
        bold: true,
      },
    ];
    const additionalAccItemTaxDataArray = [
      { text: "" },
      {
        text: `Add : ${TrimTextWithLength(item?.name, 40)} ${
          item?.rateType == "FIXED" ? "" : "(" + item?.rate + "%" + ")"
        }`,
        alignment: "right",
        bold: true,
      },
      { text: "" },
      { text: "" },
      {
        text: roundToTwo(
          parseFloat(item?.igstAmount || 0) * Number(currencyRate)
        ),
        alignment: "right",
        bold: true,
      },
      {
        text: roundToTwo(
          parseFloat(item?.taxableAmount || 0) * Number(currencyRate)
        ),
        alignment: "right",
        bold: true,
      },
    ];
    const additionalAccItemWithoutTaxDataArray = [
      { text: "" },
      {
        text: `Add : ${TrimTextWithLength(item?.name, 50)} ${
          item?.rateType == "FIXED" ? "" : "(" + item?.rate + "%" + ")"
        }`,
        alignment: "right",
        bold: true,
      },
      { text: "" },
      { text: "" },
      {
        text: roundToTwo(
          parseFloat(item?.taxableAmount || 0) * Number(currencyRate)
        ),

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

  let finalItemTable: ContentTable[] = [];
  if (isTax && isAcc) {
    // account
    // for isTax && isAcc
    finalItemTable = [
      {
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
        layout: "customItemTableLayout",
      },
    ];
  } else if (!isTax && isAcc) {
    // account
    // for !isTax && isAcc
    finalItemTable = [
      {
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
        layout: "customItemTableLayout",
      },
    ];
  } else if (isTax && !isAcc) {
    // item
    // for isTax && !isAcc
    finalItemTable = [
      {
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
        layout: "customItemTableLayout",
      },
    ];
  } else {
    // item
    // for !isTax && !isAcc
    finalItemTable = [
      {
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
        layout: "customItemTableLayout",
      },
    ];
  }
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
                // margin:[-4,-3,-4,0],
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
    // const con = await createInvPdfData(x + 1);
    // finalData.push(...JSON.parse(JSON.stringify(con)));
    const con = await createInvPdfData(x + 1);
    const parsedCon = JSON.parse(JSON.stringify(con));
    parsedCon.forEach((item: any) => {
      if (item?.table && item?.layout === "customItemTableLayout") {
        item.layout = tableLayoutDesign;
      }
    });

    finalData.push(...parsedCon);
    // finalData.push(...con);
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
    content: [...finalData],
  };
  return docDefinition;
};
