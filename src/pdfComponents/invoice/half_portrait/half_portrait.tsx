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
  InvoicePdfCustomStyle,
  InvoicePdfDefaultStyle,
  InvoicePdfInformation,
  NewHalfInvoiceTermsAndSign,
  PdfAddress,
  TrimTextWithLength,
} from "@/pdfComponents/invoiceUtils";
import { CurrencyData } from "@/static_data/Statics";
import { CountryCode } from "@/type/interfaces";
import { TDocumentDefinitions } from "pdfmake/interfaces";

export const SalesPurchaseHalfPortraitPdf = async ({
  pdfData,
  isCurrencyRate = false,
}: {
  pdfData: any;
  isCurrencyRate: boolean;
}) => {
  configurePdfMakeFonts();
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

  let companyDetailsArray: any = [];
  let pdfLines = 0;
  if (isDueAmount) {
    pdfLines = pdfLines + 1;
  }

  // invoice pdf title set
  const createInvoiceTitleArray: any = (copyIndex: number) => {
    if (isInvoiceTitle) {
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
        },
      ];
    }
    if (!isInvoiceTitle) {
      return [{}];
    }
    // if (isInvoiceTitle && isPdfType) {
    //   pdfLines = pdfLines + 1;
    //   return [
    //     {
    //       style: "bigger",
    //       table: {
    //         widths: ["100%"],
    //         body: [
    //           [
    //             {
    //               table: {
    //                 widths: ["70%", "30%"],
    //                 body: [
    //                   [
    //                     {
    //                       text: setting?.invoiceTitle,
    //                       border: [],
    //                       style: "bigger",
    //                       bold: true,
    //                     },
    //                     {
    //                       fontSize: 14,
    //                       border: [],
    //                       margin: [0, 4, 0, 0],
    //                       table: {
    //                         widths: [
    //                           "6.5%",
    //                           "26.5%",
    //                           "6.5%",
    //                           "26.5%",
    //                           "6.5%",
    //                           "27.5%",
    //                         ],
    //                         body: [
    //                           [
    //                             {
    //                               text: copyIndex === 1 ? "√" : "",
    //                               alignment: "center",
    //                             },
    //                             { text: "Original", border: [] },
    //                             {
    //                               text: copyIndex === 2 ? "√" : "",
    //                               alignment: "center",
    //                             },
    //                             { text: "Duplicate", border: [] },
    //                             {
    //                               text: copyIndex === 3 ? "√" : "",
    //                               alignment: "center",
    //                             },
    //                             { text: "Triplicate", border: [] },
    //                           ],
    //                         ],
    //                       },
    //                     },
    //                   ],
    //                 ],
    //               },
    //             },
    //           ],
    //         ],
    //       },
    //     },
    //   ];
    // }
    // if (!isInvoiceTitle && isPdfType) {
    //   pdfLines = pdfLines + 1;
    //   return [
    //     {
    //       style: "bigger",
    //       table: {
    //         widths: ["100%"],
    //         body: [
    //           [
    //             {
    //               table: {
    //                 widths: ["70%", "30%"],
    //                 body: [
    //                   [
    //                     {
    //                       text: "",
    //                       border: [],
    //                       style: "bigger",
    //                       bold: true,
    //                     },
    //                     {
    //                       fontSize: 14,
    //                       border: [],
    //                       margin: [0, 4, 0, 0],
    //                       table: {
    //                         widths: [
    //                           "6.5%",
    //                           "26.5%",
    //                           "6.5%",
    //                           "26.5%",
    //                           "6.5%",
    //                           "27.5%",
    //                         ],
    //                         body: [
    //                           [
    //                             {
    //                               text: copyIndex === 1 ? "√" : "",
    //                               alignment: "center",
    //                             },
    //                             { text: "Original", border: [] },
    //                             {
    //                               text: copyIndex === 2 ? "√" : "",
    //                               alignment: "center",
    //                             },
    //                             { text: "Duplicate", border: [] },
    //                             {
    //                               text: copyIndex === 3 ? "√" : "",
    //                               alignment: "center",
    //                             },
    //                             { text: "Triplicate", border: [] },
    //                           ],
    //                         ],
    //                       },
    //                     },
    //                   ],
    //                 ],
    //               },
    //             },
    //           ],
    //         ],
    //       },
    //     },
    //   ];
    // }
    // if (isInvoiceTitle && !isPdfType) {
    //   pdfLines = pdfLines + 1;
    //   return [
    //     {
    //       style: "bigger",
    //       table: {
    //         widths: ["100%"],
    //         body: [
    //           [
    //             {
    //               text: setting?.invoiceTitle,
    //               border: [],
    //               style: "bigger",
    //               bold: true,
    //             },
    //           ],
    //         ],
    //       },
    //     },
    //   ];
    // }
    // if (!isInvoiceTitle && !isPdfType) {
    //   return [{}];
    // }
  };

  // invoice company details set
  // -----if logo and qr both available
  if (isLogo && isQrCode) {
    pdfLines = pdfLines + 7;
    companyDetailsArray = [
      {
        margin: [-5, -3, -5, -3],
        table: {
          widths: ["15%", "35%", "35%", "15%"],
          body: [
            [
              {
                image: pdfData?.company?.logo || "logo",
                height: 130,
                width: 130,
                // alignment: "center",
                rowSpan: 5,
                margin: [0, 5, 0, 0],
              },
              {
                text: TrimTextWithLength(pdfData?.company?.printName, 40),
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

                fit: 130,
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
                  160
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
        margin: [-5, -3, -5, -3],
        table: {
          widths: ["15%", "42.5%", "42.5%"],
          body: [
            [
              {
                image: pdfData?.company?.logo || "logo",
                height: 130,
                width: 130,
                // alignment: "center",
                rowSpan: 5,
                margin: [0, 5, 0, 0],
              },
              {
                text: TrimTextWithLength(pdfData?.company?.printName, 60),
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
                  200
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
        margin: [-5, -3, -5, -3],
        table: {
          widths: ["42.5%", "42.5%", "15%"],
          body: [
            [
              {
                text: TrimTextWithLength(pdfData?.company?.printName, 60),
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

                fit: 130,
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
                  200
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
        margin: [-5, -3, -5, -3],
        table: {
          widths: ["50%", "50%"],
          body: [
            [
              {
                text: TrimTextWithLength(pdfData?.company?.printName, 68),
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
                  255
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
    const itemNameRowCount = 1;
    const totalItemRow = itemNameRowCount;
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
        text: [{ text: TrimTextWithLength(item?.name, 60), bold: true }],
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
        text: [{ text: TrimTextWithLength(item?.name, 70), bold: true }],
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
        text: [{ text: TrimTextWithLength(item?.name, 90), bold: true }],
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
        text: [{ text: TrimTextWithLength(item?.name, 100), bold: true }],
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
        text: `Add : ${TrimTextWithLength(item?.name, 60)} ${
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
        text: `Add : ${TrimTextWithLength(item?.name, 70)} ${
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
    pdfSingleLineLength: 52,
    nameLength: 80,
    addressLength: 130,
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

  // terms and conditions space = 10 lines + 2 for item table
  pdfLines = pdfLines + 10 + 2;

  let tempEmptyItemArray: any = [];
  if (pdfLines < 38) {
    tempEmptyItemArray = addEmptyItemDataArray({
      isTax: isTax,
      pdfLines: pdfLines,
      totalLines: 38,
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
  const docDefinition: TDocumentDefinitions = {
    images: {
      logo: "https://www.chapter1.finance/og.png",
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
    content: [
      // title
      ...createInvoiceTitleArray(1),
      // new pdf top
      {
        style: "bigger",
        table: {
          widths: ["75%", "25%"],
          body: [
            [
              ...companyDetailsArray,
              {
                style: "smaller",
                margin: [4, 0, 4, 0],
                table: {
                  widths: ["40%", "3%", "57%"],
                  body: invoiceDataArray,
                },
                layout: "noBorders",
                rowSpan: 2,
              },
            ],
            [
              {
                margin: [0, -3, 0, -3],
                style: "smaller",
                table: {
                  widths: ["50%", "50%"],
                  body: [
                    [
                      // bill to
                      {
                        border: [false, false, true, false],
                        margin: [4, 0, 4, 0],
                        table: {
                          widths: ["25%", "3%", "72%"],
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
                                  80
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
                                  130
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
                                      text: pdfData?.billTo?.gstNumber,
                                      bold: true,
                                    },
                                  ],
                                ]
                              : []),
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
                                      text: pdfData?.billTo?.msmeNumber,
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
                          widths: ["25%", "3%", "72%"],
                          margin: [4, 0, 4, 0],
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
                                  80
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
                                  130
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
                                      text:
                                        pdfData?.shipTo?.phoneNumber ||
                                        pdfData?.shipTo?.AltPhoneNumber,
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
                                      text: pdfData?.shipTo?.gstNumber,
                                      bold: true,
                                    },
                                  ],
                                ]
                              : []),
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
                                      text: pdfData?.shipTo?.msmeNumber,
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
      // item table data
      ...finalItemTable,
      //   narration and bank
      {
        unbreakable: true,
        table: {
          widths: ["80%", "20%"],
          body: [
            //   narration
            [
              {
                margin: [-5, -3, -5, -3],
                table: {
                  widths: ["12%", "44%", "44%"],
                  body: [
                    [
                      { text: "Bank Details:", bold: true },
                      {
                        text: `A/C Holder Name: ${
                          pdfData?.bankAccHolderName
                            ? pdfData?.bankAccHolderName
                            : "-"
                        }`,
                      },
                      {
                        text: `Bank Name : ${
                          pdfData?.bankName ? pdfData?.bankName : "-"
                        }`,
                      },
                    ],
                  ],
                },
              },
              {
                layout: "noBorders",
                table: {
                  widths: ["60%", "40%"],
                  body: calTableData?.length > 0 ? calTableData : [[" ", " "]],
                },
                rowSpan: 3,
              },
            ],
            //   total amount
            [
              {
                margin: [-5, -3, -5, -3],
                table: {
                  widths: ["33.33%", "33.33%", "33.34%"],
                  body: [
                    [
                      {
                        text: `A/C No : ${
                          pdfData?.bankAccNo ? pdfData?.bankAccNo : "-"
                        }`,
                      },
                      {
                        text: `IFSC Code : ${
                          pdfData?.bankIfsc ? pdfData?.bankIfsc : "-"
                        }`,
                      },
                      {
                        text: `SWIFT Code : ${
                          pdfData?.bankSwiftCode ? pdfData?.bankSwiftCode : "-"
                        }`,
                      },
                    ],
                  ],
                },
              },
              {},
            ],
            [
              {
                text: `Narration / Note: ${
                  pdfData?.narration ? pdfData?.narration : ""
                }`,
              },
              {},
            ],
            [
              {
                table: {
                  widths: ["15%", "85%"],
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
      //   terms
      ...(await NewHalfInvoiceTermsAndSign(isTerm, isSign, company, pdfData)),

      //   finish
      {
        text: [
          "Generated By ",
          {
            text: "CHAPTER.1",
            link: "https://app.chapter1.finance/",
            color: "green",
            bold: true,
          },
          " | ",
          "This Is A Computer Generated Invoice",
        ],
        alignment: "center",
      },
      {
        text: "------------------------------------------------------------------------------------------------------------------------------------------------------------------",
      },
    ],
  };
  return docDefinition;
};
