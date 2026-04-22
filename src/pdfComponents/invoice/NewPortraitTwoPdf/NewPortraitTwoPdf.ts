import { roundToTwo } from "@/lib/calculations/AmountTable";
import { numberToCurrencyWords } from "@/lib/currencyConverter";
import {
  calculateLines,
  configurePdfMakeFonts,
  EInvoicePdfTable,
  InvoicePdfFooter,
  InvoicePdfInformation,
  PdfAddress,
  TrimTextWithLength
} from "@/pdfComponents/invoiceUtils";
import { RegularInvoiceEmptyLines, RegularInvoicePdfCustomStyle, RegularInvoicePdfDefaultStyle, RegularInvoiceTermsSignAndBank } from "@/pdfComponents/regularInvoiceUtils";
import { CurrencyData } from "@/static_data/Statics";
import { CountryCode } from "@/type/interfaces";
import { Content, TDocumentDefinitions } from "pdfmake/interfaces";
export const NewPortraitTwoPdf = async ({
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
  const isIGst = pdfData.billTo.state !== company.state;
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
    ? "Bill From:"
    : "Bill To:";
  const shipToName = [
    "PURCHASE_ORDER",
    "PURCHASE_INVOICE",
    "PURCHASE_RETURN",
    "RECEIPT_NOTE",
    "IMPORT_INVOICE",
  ].includes(setting?.invoiceType)
    ? "Ship From:"
    : "Ship To:";
  const currencyRate = isCurrencyRate ? Number(pdfData?.currencyRate) || 1 : 1;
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
    roundToTwo(Number(pdfData?.roundOffAmount) * currencyRate) || 0;

  let companyDetailsArray: any = [];
  let eInvoiceTableData: any = [];
  let tempItemArray: any = [];
  let tempAccItemArray: any = [];
  let tempCSGstHSNItemArray: any = [];
  let tempIGstHSNItemArray: any = [];

  let tempTaxableAmount = 0, tempAdditionalTaxableAmount = 0, tempTaxTotal = 0, tempAddTaxTotal = 0;
  let tempHsnCgstTotal = 0, tempHsnSgstTotal = 0, tempHsnIgstTotal = 0, tempHsnTaxableTotal = 0, tempHsnTotal = 0;
  let pdfLines = 0;
  // invoice pdf title set



  if (isInvoiceTitle) {
    pdfLines = pdfLines + 1; //size
  }
  if (isDueAmount) {
    pdfLines = pdfLines + 1;
  }

  // bank details and terms and sign and amount in word
  pdfLines = pdfLines + 6 + 2;

  const getInvColumnData = (copyIndex: number) => {
    const colData = [
      {
        text: copyIndex === 1 ? "√" : "",
        alignment: "center",
      },
      { text: "Original", border: [] },
    ]
    let widths = ["85%", "15%"];
    let colWidths = ["19.5%", "80.5%"]
    switch (invoiceCopyCount) {
      case 1:
        break;

      case 2:
        colData.push(
          {
            text: copyIndex === 2 ? "√" : "",
            alignment: "center",
          },
          { text: "Duplicate", border: [] },
        )
        widths = ["75%", "25%"]
        colWidths = ["9.75%", "40.25%", "9.75%", "40.25%"]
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
          { text: "Triplicate", border: [] },
        )
        widths = ["60%", "40%"]
        colWidths = ["6.5%", "26.5%", "6.5%", "26.5%", "6.5%", "27.5%"]
        break;

      default:
        throw new Error("Invalid option selected.");
    }
    return { colData, widths, colWidths };
  }

  // invoice pdf title set
  const createInvoiceTitleArray = (copyIndex: number) => {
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
                          style: "smaller",
                          border: [],
                          // margin: [0, 4, 0, 0],
                          table: {
                            widths: colWidths,
                            body: [
                              colData,
                            ],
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
                          style: "smaller",
                          border: [],
                          // margin: [0, 4, 0, 0],
                          table: {
                            widths: colWidths,
                            body: [
                              colData,
                            ],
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

  if (eInvoiceData) {
    pdfLines = pdfLines + 5;
    eInvoiceTableData = await EInvoicePdfTable({
      eInvoiceData: eInvoiceData,
    });
  }

  // -----if logo
  if (isLogo) {
    const msMECount = pdfData?.company?.msme && isMsMe ? 1 : 0;
    // address line count calculateLines
    const addressLineCount = calculateLines(TrimTextWithLength(
      PdfAddress({
        address: pdfData?.company?.address ? pdfData?.company?.address?.replace(/\n/g, " ") : "",
        city: pdfData?.company?.city ? pdfData?.company?.city : "",
        state: pdfData?.company?.state ? pdfData?.company?.state : "",
        pinCode: pdfData?.company?.pincode ? pdfData?.company?.pincode : "",
      }),
      140
    ), 70);
    // 6 for default logo size company details
    const totalCompanyDetailsCount = 8;
    const dueDateCount = pdfData?.dueDate ? 1 : 0;
    const orderNoCount = pdfData?.OrderNo?.invoiceNo ? 1 : 0;
    const orderDateCount = pdfData?.OrderNo?.invoiceDate ? 1 : 0;
    const eWayBillNoCount = eWayBillNo ? 1 : 0;
    const eWayBillDateCount = eWayBillDate ? 1 : 0;
    // 2 default for invoice no and invoice date
    const invoiceDetailsCount =
      2 +
      dueDateCount +
      orderNoCount +
      orderDateCount +
      eWayBillNoCount +
      eWayBillDateCount;
    pdfLines =
      pdfLines + Math.max(totalCompanyDetailsCount, invoiceDetailsCount);

    companyDetailsArray = [
      {
        style: "bigger",
        table: {
          widths: ["15%", "50%", "35%"],
          body: [
            [
              {
                image: pdfData?.company?.logo || "logo",
                height: 80,
                width: 80,
                alignment: "center",
                margin: [-1, 0],
                rowSpan: 4 + msMECount,
                border: [true, true, false, true]
              },
              {
                text: TrimTextWithLength(pdfData?.company?.printName, 70),
                bold: true,
                border: [false, true, true, false],
                fontSize: 10,
              },
              {

                rowSpan: 4 + msMECount,
                layout: "noBorders",
                style: "smaller",
                table: {
                  widths: ["30%", "70%"],
                  body: [
                    [
                      { text: "Invoice No:" },
                      {
                        text: pdfData?.invoiceNo ? pdfData?.invoiceNo : "-",
                        bold: true,
                      },
                    ],
                    [
                      { text: "Invoice Date:" },
                      {
                        text: pdfData?.invoiceDate ? pdfData?.invoiceDate : "-",
                        bold: true,
                      },
                    ],
                    ...(pdfData?.dueDate
                      ? [
                        [
                          {
                            text: "Due Day:",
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
                            text: pdfData?.OrderNo?.invoiceNo
                              ? "Order No:"
                              : "",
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
                            text: "Order Date:",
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
                            text: "E-way No:",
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
                            text: "E-way Date:",
                          },
                          {
                            text: eWayBillDate,
                            bold: true,
                          },
                        ],
                      ]
                      : []),
                  ]
                }

              },
            ],

            [
              {
              },
              {
                text: TrimTextWithLength(
                  PdfAddress({
                    address: pdfData?.company?.address ? pdfData?.company?.address?.replace(/\n/g, " ") : "",
                    city: pdfData?.company?.city ? pdfData?.company?.city : "",
                    state: pdfData?.company?.state ? pdfData?.company?.state : "",
                    pinCode: pdfData?.company?.pincode ? pdfData?.company?.pincode : "",
                  }),
                  140
                ),
                bold: true,
                style: "smaller",
                border: [false, false, true, false]
              },
              {

              },
            ],

            [
              {
              },
              {
                layout: "noBorders",
                style: "smaller",
                border: [false, false, true, false],
                table: {
                  widths: ["50%", "50%"],
                  body: [
                    [
                      { text: "GSTIN:" },
                      { text: "Mobile:" }
                    ],
                    [
                      {
                        text: pdfData?.company?.gstNo ? pdfData?.company?.gstNo : "-",
                        bold: true,
                      },
                      {
                        text: pdfData?.company?.phoneNumber ? pdfData?.company?.phoneNumber : pdfData?.company?.AltPhoneNumber ? pdfData?.company?.AltPhoneNumber : "-",
                        bold: true,
                      }
                    ]
                  ],
                }
              },
              {

              },
            ],
            ...(pdfData?.company?.msme && isMsMe
              ? [
                [
                  {
                  },
                  {
                    style: "smaller",
                    text: ["MSME No: ", { text: pdfData?.company?.msme ? pdfData?.company?.msme : "-", bold: true }],
                    border: [false, false, true, false],
                  },
                  {

                  },
                ],
              ]
              : []),
            [
              {
              },
              {
                style: "smaller",
                text: ["Pan No: ", { text: pdfData?.company?.pancard ? pdfData?.company?.pancard : "-", bold: true }],
                border: [false, false, true, true]
              },
              {

              },
            ],

          ],
        },
      },
    ];
  }
  // -----if no logo
  if (!isLogo) {
    const addressLineCount = calculateLines(
      TrimTextWithLength(
        PdfAddress({
          address: pdfData?.company?.address ? pdfData?.company?.address : "",
          city: pdfData?.company?.city ? pdfData?.company?.city : "",
          state: pdfData?.company?.state ? pdfData?.company?.state : "",
          pinCode: pdfData?.company?.pincode ? pdfData?.company?.pincode : ""
        }),
        188
      ),
      94
    );
    const msMeCount = pdfData?.company?.msme && isMsMe ? 1 : 0;

    const totalCompanyDetailsCount =
      4 +
      addressLineCount +
      1 + 1 +
      msMeCount;
    const dueDateCount = pdfData?.dueDate ? 1 : 0;
    const orderNoCount = pdfData?.OrderNo?.invoiceNo ? 1 : 0;
    const orderDateCount = pdfData?.OrderNo?.invoiceDate ? 1 : 0;
    const eWayBillNoCount = eWayBillNo ? 1 : 0;
    const eWayBillDateCount = eWayBillDate ? 1 : 0;
    // 2 default for invoice no and invoice date
    const invoiceDetailsCount =
      2 +
      dueDateCount +
      orderNoCount +
      orderDateCount +
      eWayBillNoCount +
      eWayBillDateCount;
    pdfLines = pdfLines + Math.max(totalCompanyDetailsCount, invoiceDetailsCount);

    companyDetailsArray = [
      {
        style: "bigger",
        table: {
          widths: ["65%", "35%"],
          body: [
            [
              {
                text: TrimTextWithLength(pdfData?.company?.printName, 94),
                bold: true,
                border: [true, true, true, false],
                fontSize: 10,
              },
              {

                rowSpan: 4 + msMeCount,
                layout: "noBorders",
                style: "smaller",
                table: {
                  widths: ["30%", "70%"],
                  body: [
                    [
                      { text: "Invoice No:" },
                      {
                        text: pdfData?.invoiceNo ? pdfData?.invoiceNo : "-",
                        bold: true,
                      },
                    ],
                    [
                      { text: "Invoice Date:" },
                      {
                        text: pdfData?.invoiceDate ? pdfData?.invoiceDate : "-",
                        bold: true,
                      },
                    ],
                    ...(pdfData?.dueDate
                      ? [
                        [
                          {
                            text: "Due Day:",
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
                            text: pdfData?.OrderNo?.invoiceNo
                              ? "Order No:"
                              : "",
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
                            text: "Order Date:",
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
                            text: "E-way No:",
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
                            text: "E-way Date:",
                          },
                          {
                            text: eWayBillDate,
                            bold: true,
                          },
                        ],
                      ]
                      : []),
                  ]
                }

              },
            ],

            [
              {
                style: "smaller",
                text: TrimTextWithLength(
                  PdfAddress({
                    address: pdfData?.company?.address ? pdfData?.company?.address?.replace(/\n/g, " ") : "",
                    city: pdfData?.company?.city ? pdfData?.company?.city : "",
                    state: pdfData?.company?.state ? pdfData?.company?.state : "",
                    pinCode: pdfData?.company?.pincode ? pdfData?.company?.pincode : "",
                  }),
                  188
                ),
                bold: true,
                border: [true, false, true, false]
              },
              {

              },
            ],

            [
              {
                layout: "noBorders",
                style: "smaller",
                border: [true, false, true, false],
                table: {
                  widths: ["50%", "50%"],
                  body: [
                    [
                      { text: "GSTIN:" },
                      { text: "Mobile:" }
                    ],
                    [
                      { text: pdfData?.company?.gstNo ? pdfData?.company?.gstNo : "-", bold: true },
                      {
                        text: pdfData?.company?.phoneNumber ? pdfData?.company?.phoneNumber : pdfData?.company?.AltPhoneNumber ? pdfData?.company?.AltPhoneNumber : "-",
                        bold: true,
                      }
                    ]
                  ],
                }
              },
              {

              },
            ],
            ...(pdfData?.company?.msme && isMsMe
              ? [
                [
                  {
                    style: "smaller",
                    text: ["MSME No: ", { text: pdfData?.company?.msme ? pdfData?.company?.msme : "-", bold: true }],
                    border: [true, false, true, false],
                  },
                  {
                  },
                ],
              ]
              : []),
            [
              {
                style: "smaller",
                text: ["Pan No: ", { text: pdfData?.company?.pancard ? pdfData?.company?.pancard : "-", bold: true }],
                border: [true, false, true, true]
              },
              {

              },
            ],
          ],
        },
      },
    ];
  }

  const billToAddressLinesCount = 4 + calculateLines(TrimTextWithLength(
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
    160
  ), 80);

  const shipToAddressLinesCount = 4 + calculateLines(TrimTextWithLength(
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
    160
  ), 80);

  pdfLines = pdfLines + billToAddressLinesCount + shipToAddressLinesCount;

  // transport data set
  const transportDataArray = isTransport
    ? [
      {
        style: "smaller",
        table: {
          widths: ["15%", "35%", "15%", "35%"],
          body: [
            [
              { text: "Transporter:", },
              {
                text: pdfData?.transport?.name
                  ? pdfData?.transport?.name
                  : "-",
                bold: true,
                colSpan: 3,
              },
              {},
              {},
            ],
            [
              {
                text: "Vehicle No:",
              },
              {
                text: pdfData?.vehicleNo ? pdfData?.vehicleNo : "-",
                bold: true,
              },
              {
                text: "Transport Mode:",
              },
              {
                text: pdfData?.transportMode ? pdfData?.transportMode : "-",
                bold: true,
              },
            ],
            [
              {
                text: "LR No:",
              },
              {
                text: pdfData?.lrNo ? pdfData?.lrNo : "-",
                bold: true,
              },
              {
                text: "LR Date:",
              },
              {
                text: pdfData?.lrDate ? pdfData?.lrDate : "-",
                bold: true,
              },
            ],
          ],
        },
      },
    ]
    : [];

  if (isTransport) {
    pdfLines = pdfLines + 3;
  }


  // for import and export data

  const importExportTable = isImportExport ? [
    {
      table: {
        widths: ["16.66%", "16.66%", "16.66%", "16.66%", "16.66%", "16.7%",],
        body: [
          [
            {
              text: "Currency Code:",
              border: [true, true, false, true],
            },
            {
              text: pdfData?.currencyCode ? pdfData?.currencyCode : "-",
              alignment: "center",
              bold: true,
              border: [false, true, true, true],
            },
            {
              text: "Currency Rate:",
              border: [true, true, false, true],
            },
            {
              text: pdfData?.currencyRate ? pdfData?.currencyRate : "-",
              alignment: "right",
              bold: true,
              border: [false, true, true, true],
            },
            {
              text: "Shipping Date:",
              border: [true, true, false, true],
            },
            {
              text: pdfData?.shippingDate ? pdfData?.shippingDate : "-",
              alignment: "right",
              bold: true,
              border: [false, true, true, true],
            },
          ],
          [
            {
              text: "Shipping Bill No:",
              border: [true, true, false, true],
            },
            {
              text: pdfData?.shippingBillNo ? pdfData?.shippingBillNo : "-",
              alignment: "right",
              bold: true,
              border: [false, true, true, true],
              colSpan: 2
            },
            {
            },
            {
              text: "Port Code:",
              border: [true, true, false, true],
            },
            {
              text: pdfData?.portCode ? pdfData?.portCode : "-",
              alignment: "right",
              bold: true,
              border: [false, true, true, true],
              colSpan: 2
            },
            {
            },
          ],
          [
            {
              text: "Port Of Loading:",
              border: [true, true, false, true],
            },
            {
              text: pdfData?.portOfLoading ? pdfData?.portOfLoading : "-",
              alignment: "right",
              bold: true,
              border: [false, true, true, true],
              colSpan: 2
            },
            {
            },
            {
              text: "Port Of Discharge:",
              border: [true, true, false, true],
            },
            {
              text: pdfData?.portOfDischarge ? pdfData?.portOfDischarge : "-",
              alignment: "right",
              bold: true,
              border: [false, true, true, true],
              colSpan: 2
            },
            {
            },
          ],
        ],
      },
    },
  ] : [];

  if (isImportExport) {
    pdfLines = pdfLines + 3;
  }

  // table items data set
  pdfData?.items?.forEach((item: any, index: number) => {
    const isAltUom = item?.altUom ? item.uom !== item?.altUom : false;
    const items = [
      { text: index + 1, border: [true, false, true, false], alignment: "center", bold: true },
      { text: TrimTextWithLength(item?.name, 54), border: [true, false, true, false], bold: true },
      { text: item?.hsn ? item?.hsn : "-", border: [true, false, true, false], alignment: "right", bold: true },
      { text: isAltUom ? item?.altQty : item?.qty, border: [true, false, true, false], alignment: "right", bold: true },
      { text: isAltUom ? item?.altUom : item.uom, border: [true, false, true, false], alignment: "center", bold: true },
      { text: roundToTwo(parseFloat(item?.rate || 0) * currencyRate), border: [true, false, true, false], alignment: "right", bold: true },
      { text: roundToTwo((item?.total || 0) * currencyRate), border: [true, false, true, false], alignment: "right", bold: true },
    ]
    const accountItems = [
      { text: index + 1, border: [true, false, true, false], alignment: "center", bold: true },
      { text: TrimTextWithLength(item?.name, 64), border: [true, false, true, false], bold: true },
      { text: item?.hsn ? item?.hsn : "-", border: [true, false, true, false], alignment: "right", bold: true },
      { text: roundToTwo(parseFloat(item?.rate || 0) * currencyRate), border: [true, false, true, false], alignment: "right", bold: true },
      { text: roundToTwo((item?.total || 0) * currencyRate), border: [true, false, true, false], alignment: "right", bold: true },
    ]
    tempItemArray.push(items);
    tempAccItemArray.push(accountItems);
    tempTaxableAmount += parseFloat(item?.total || 0);
    pdfLines = pdfLines + 1;
  })

  // table additional items data set
  pdfData?.additionalupper?.forEach((item: any, index: number) => {
    const items = [
      { text: "", border: [true, false, true, false], alignment: "center" },
      {
        text: `Add: ${TrimTextWithLength(item?.name, 48)} ${item?.rateType == "FIXED" ? "" : "(" + item?.rate + "%" + ")"}`,
        alignment: "right",
        bold: true,
        border: [true, false, true, false]
      },
      { text: "", border: [true, false, true, false], alignment: "right" },
      { text: "", border: [true, false, true, false], alignment: "right" },
      { text: "", border: [true, false, true, false], alignment: "center" },
      { text: "", border: [true, false, true, false], alignment: "right" },
      {
        text: roundToTwo(parseFloat(item?.taxableAmount || 0) * currencyRate),
        border: [true, false, true, false], alignment: "right", bold: true
      },
    ]
    const accountItems = [
      { text: "", border: [true, false, true, false], alignment: "center" },
      {
        text: `Add: ${TrimTextWithLength(item?.name, 58)} ${item?.rateType == "FIXED" ? "" : "(" + item?.rate + "%" + ")"}`,
        alignment: "right",
        bold: true,
        border: [true, false, true, false],
      },
      { text: "", border: [true, false, true, false], alignment: "right" },
      { text: "", border: [true, false, true, false], alignment: "right" },
      {
        text: roundToTwo(parseFloat(item?.taxableAmount || 0) * currencyRate),
        border: [true, false, true, false], alignment: "right", bold: true
      },
    ]
    tempItemArray.push(items);
    tempAccItemArray.push(accountItems);
    tempAdditionalTaxableAmount += parseFloat(item?.total || 0);
    pdfLines = pdfLines + 1;
  })

  // item table
  pdfData?.hsnItemData?.forEach((item: any) => {
    tempHsnCgstTotal += Number(item?.totalCGstAmount || 0);
    tempHsnSgstTotal += Number(item?.totalSGstAmount || 0);
    tempHsnIgstTotal += Number(item?.totalIGstAmount || 0);
    tempHsnTaxableTotal += Number(item?.totalTaxable || 0);
    tempHsnTotal +=
      Number(item?.totalTaxable || 0) + Number(item?.totalIGstAmount || 0);
    const iGst = [
      { text: item?.hsn, alignment: "center", bold: true },
      {
        text: roundToTwo(Number(item?.igst || 0)),
        bold: true,
        alignment: "center",
      },
      {
        text: roundToTwo(
          Number(item?.totalIGstAmount || 0) * currencyRate
        ),
        bold: true,
        alignment: "right",
      },
      {
        text: roundToTwo(
          Number(item?.totalTaxable || 0) +
          Number(item?.totalIGstAmount || 0) * currencyRate
        ),
        bold: true,
        alignment: "right",
      }
    ]
    const cGstSGst = [
      { text: item?.hsn, alignment: "center", bold: true },
      {
        text: roundToTwo(Number(item?.cgst || 0)),
        bold: true,
        alignment: "center",
      },
      {
        text: roundToTwo(
          Number(item?.totalCGstAmount || 0) * currencyRate
        ),
        bold: true,
        alignment: "right",
      },
      {
        text: roundToTwo(Number(item?.sgst || 0)),
        bold: true,
        alignment: "right",
      },
      {
        text: roundToTwo(
          Number(item?.totalSGstAmount || 0) * currencyRate
        ),
        bold: true,
        alignment: "right",
      },
      {
        text: roundToTwo(
          (Number(item?.totalTaxable || 0) +
            Number(item?.totalIGstAmount || 0)) *
          currencyRate
        ),
        bold: true,
        alignment: "right",
      },
    ]
    tempCSGstHSNItemArray.push(cGstSGst);
    tempIGstHSNItemArray.push(iGst);
  })

  let itemTable: Content = []
  let hsnTable: Content = []

  const subTotal = tempTaxableAmount + tempAdditionalTaxableAmount;

  const isInvDiscount = Number(pdfData?.discountAmount || 0) > 0 ? true : false;
  const isTaxableAmt = (tempTaxableAmount + tempAdditionalTaxableAmount - Number(pdfData?.discountAmount || 0)) > 0 ? true : false;
  const isCGstAmt = !isIGst && cGSTTotal > 0 ? true : false;
  const isSGstAmt = !isIGst && sGSTTotal > 0 ? true : false;
  const isIGstAmt = isIGst && iGSTTotal > 0 ? true : false;
  const isCessAmt = cessTotal > 0 ? true : false;
  const isTCSAmt = tcsAmount > 0 ? true : false;
  const isTDSAmt = tdsAmount > 0 ? true : false;
  const isRoundOffAmt = roundOffAmount != 0 ? true : false;
  const itemTableRowCount = 2 + (isInvDiscount ? 1 : 0) + (isTaxableAmt ? 1 : 0) + (isCGstAmt ? 1 : 0) + (isSGstAmt ? 1 : 0) + (isIGstAmt ? 1 : 0) + (isCessAmt ? 1 : 0) + (isTCSAmt ? 1 : 0) + (isTDSAmt ? 1 : 0) + (isRoundOffAmt ? 1 : 0);
  pdfLines = pdfLines + itemTableRowCount;

  if (isTaxTable) {
    pdfLines = pdfLines + 3 + tempIGstHSNItemArray?.length;
    if (isIGst) {
      hsnTable = [{
        unbreakable: true,
        table: {
          widths: ["25%", "25%", "25%", "25%"],
          body: [
            [
              {
                text: "HSN/SAC",
                bold: true,
                rowSpan: 2,
                alignment: "center",
                margin: [0, 5]
              },
              {
                text: "IGST",
                bold: true,
                colSpan: 2,
                alignment: "center",
              },
              {
              },
              {
                text: "Total Tax Amount",
                bold: true,
                rowSpan: 2,
                alignment: "center",
                margin: [0, 5]
              },
            ],
            [
              {
              },
              {
                text: "Rate",
                alignment: "center",
                bold: true,
              },
              {
                text: "Amount",
                alignment: "center",
                bold: true,
              },
              {
                text: "Total Tax Amount",
                rowSpan: 2,
                alignment: "center",
                bold: true
              },
            ],
            ...tempIGstHSNItemArray,
            [
              { text: "Total", alignment: "right", bold: true },
              { text: "", alignment: "right" },
              {
                text: roundToTwo(tempHsnIgstTotal * currencyRate),
                alignment: "right",
                bold: true,
              },
              {
                text: roundToTwo(tempHsnTotal * currencyRate),
                alignment: "right",
                bold: true,
              }
            ],
          ]
        }
      }]
    } else {
      hsnTable = [
        {
          unbreakable: true,
          table: {
            widths: ["16.66%", "16.66%", "16.66%", "16.66%", "16.66%", "16.7%"],
            body: [
              [
                {
                  text: "HSN/SAC",
                  rowSpan: 2,
                  alignment: "center",
                  margin: [0, 5]
                },
                {
                  text: "CGST",
                  colSpan: 2,
                  alignment: "center",
                },
                {
                },
                {
                  text: "SGST",
                  colSpan: 2,
                  alignment: "center",
                },
                {
                },
                {
                  text: "Total Tax Amount",
                  rowSpan: 2,
                  alignment: "center",
                  margin: [0, 5]
                },
              ],
              [
                {
                },
                {
                  text: "Rate",
                  alignment: "center",
                },
                {
                  text: "Amount",
                  alignment: "center",
                },
                {
                  text: "Rate",
                  alignment: "center",
                },
                {
                  text: "Amount",
                  alignment: "center",
                },
                {
                  text: "Total Tax Amount",
                  rowSpan: 2,
                  alignment: "center",
                },
              ],
              ...tempCSGstHSNItemArray,
              [
                {
                  text: "Total",
                  alignment: "right",
                  bold: true
                },
                { text: "", alignment: "right" },
                {
                  text: roundToTwo(tempHsnCgstTotal * currencyRate),
                  bold: true,
                  alignment: "right"
                },
                { text: "", alignment: "right" },
                {
                  text: roundToTwo(tempHsnSgstTotal * currencyRate),
                  bold: true,
                  alignment: "right"
                },
                {
                  text: roundToTwo(tempHsnTotal * currencyRate),
                  bold: true,
                  alignment: "right"
                }
              ],
            ]
          }
        }
      ]

    }
  }

  let tempEmptyItemArray: any = [];
  if (pdfLines < 55) {
    tempEmptyItemArray = await RegularInvoiceEmptyLines({
      pdfLines: pdfLines,
      totalLines: 55,
      isAcc: isAcc,
    });
  }

  if (isAcc) {
    itemTable = [
      {
        table: {
          widths: ["6%", "61%", "9%", "12%", "12%"],
          body: [
            [
              { text: "S.No.", alignment: "center", bold: true, },
              { text: "ITEMS", alignment: "center", bold: true, },
              { text: "HSN", alignment: "center", bold: true, },
              { text: "RATE", alignment: "center", bold: true, },
              { text: "AMOUNT", alignment: "center", bold: true, },
            ],
            ...tempAccItemArray,
            ...tempEmptyItemArray,

            ...(isInvDiscount ?
              [[
                { text: "", border: [true, false, true, false], alignment: "center", bold: true, },
                {
                  text: `Discount ${pdfData?.discountType == "PERCENTAGE" ? "(" + pdfData?.discountPercentage + "%)" : ""}`,
                  border: [true, false, true, false], alignment: "right", bold: true,
                },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                  text: `-${roundToTwo(Number(pdfData?.discountAmount || 0) * currencyRate)}`,
                  alignment: "right", border: [true, false, true, false],
                  bold: true,
                },
              ]] : []),

            ...(isTaxableAmt ?
              [[
                { text: "", border: [true, false, true, false], alignment: "center", bold: true, },
                {
                  text: `Taxable Amt`,
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                  text: roundToTwo((tempTaxableAmount + tempAdditionalTaxableAmount - Number(pdfData?.discountAmount || 0)) * currencyRate),
                  alignment: "right", border: [true, false, true, false],
                  bold: true,
                },
              ]] : []),

            ...(isCGstAmt ?
              [[
                { text: "", border: [true, false, true, false], alignment: "center", bold: true, },
                {
                  text: "CGST",
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                  text: roundToTwo(cGSTTotal * currencyRate),
                  alignment: "right",
                  border: [true, false, true, false],
                  bold: true,
                },
              ]] : []),

            ...(isSGstAmt ?
              [[
                { text: "", border: [true, false, true, false], alignment: "center", bold: true, },
                {
                  text: "SGST",
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                  text: roundToTwo(sGSTTotal * currencyRate),
                  alignment: "right",
                  border: [true, false, true, false],
                  bold: true,
                },
              ]] : []),

            ...(isIGstAmt ?
              [[
                { text: "", border: [true, false, true, false], alignment: "center", bold: true, },
                {
                  text: "IGST",
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                  text: roundToTwo(iGSTTotal * currencyRate),
                  alignment: "right",
                  border: [true, false, true, false],
                  bold: true,
                },
              ]] : []),

            ...(isCessAmt ?
              [[
                { text: "", border: [true, false, true, false], alignment: "center", bold: true, },
                {
                  text: "CESS",
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                  text: roundToTwo(cessTotal * currencyRate),
                  alignment: "right",
                  border: [true, false, true, false],
                  bold: true,
                },
              ]] : []),

            ...(isTCSAmt ?
              [[
                { text: "", border: [true, false, true, false], alignment: "center", bold: true, },
                {
                  text: "TCS",
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                  text: roundToTwo(tcsAmount),
                  alignment: "right",
                  border: [true, false, true, false],
                  bold: true,
                },
              ]] : []),

            ...(isTDSAmt ?
              [[
                { text: "", border: [true, false, true, false], alignment: "center", bold: true, },
                {
                  text: "TDS",
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                  text: roundToTwo(tdsAmount),
                  alignment: "right",
                  border: [true, false, true, false],
                  bold: true,
                },
              ]] : []),

            ...(isRoundOffAmt ?
              [[
                { text: "", border: [true, false, true, false], alignment: "center", bold: true, },
                {
                  text: "Round Off",
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                  text: roundOffAmount >= 0
                    ? "+" + (roundOffAmount || 0)
                    : roundOffAmount || 0,
                  alignment: "right",
                  border: [true, false, true, false],
                  bold: true,
                },
              ]] : []),

            [
              { text: "", alignment: "center", bold: true, },
              { text: "TOTAL", alignment: "right", bold: true, },
              { text: "" },
              { text: "" },
              {
                text: roundToTwo((pdfData?.netAmount) * currencyRate),
                alignment: "right",
                bold: true,
              },
            ],
          ]
        }
      }
    ]
  }
  if (!isAcc) {
    itemTable = [
      {
        table: {
          widths: ["6%", "43%", "9%", "12%", "6%", "12%", "12%"],
          body: [
            [
              { text: "S.No.", alignment: "center", bold: true, },
              { text: "ITEMS", alignment: "center", bold: true, },
              { text: "HSN", alignment: "center", bold: true, },
              { text: "QTY", alignment: "center", bold: true, },
              { text: "UNIT", alignment: "center", bold: true, },
              { text: "RATE", alignment: "center", bold: true, },
              { text: "AMOUNT", alignment: "center", bold: true, },
            ],
            ...tempItemArray,
            ...tempEmptyItemArray,

            ...(isInvDiscount ?
              [[
                {
                  text: "",
                  border: [true, false, true, false],
                  alignment: "center",
                  bold: true,
                },
                {
                  text: `Discount ${pdfData?.discountType == "PERCENTAGE" ? "(" + pdfData?.discountPercentage + "%)" : ""}`,
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "center", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                  text: `-${roundToTwo(Number(pdfData?.discountAmount || 0) * currencyRate)}`,
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
              ]] : []),

            ...(isTaxableAmt ?
              [[
                {
                  text: "",
                  border: [true, false, true, false],
                  alignment: "center",
                  bold: true,
                },
                {
                  text: `Taxable Amt`,
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "center", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                  text: roundToTwo((tempTaxableAmount + tempAdditionalTaxableAmount - Number(pdfData?.discountAmount || 0)) * currencyRate),
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
              ]] : []),

            ...(isCGstAmt ?
              [[
                {
                  text: "",
                  border: [true, false, true, false],
                  alignment: "center",
                  bold: true,
                },
                {
                  text: "CGST",
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "center", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                  text: roundToTwo(cGSTTotal * currencyRate),
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
              ]] : []),

            ...(isSGstAmt ?
              [[
                {
                  text: "",
                  border: [true, false, true, false],
                  alignment: "center",
                  bold: true,
                },
                {
                  text: "SGST",
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "center", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                  text: roundToTwo(sGSTTotal * currencyRate),
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
              ]] : []),

            ...(isIGstAmt ?
              [[
                {
                  text: "",
                  border: [true, false, true, false],
                  alignment: "center",
                  bold: true,
                },
                {
                  text: "IGST",
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "center", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                  text: roundToTwo(iGSTTotal * currencyRate),
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
              ]] : []),

            ...(isCessAmt ?
              [[
                {
                  text: "",
                  border: [true, false, true, false],
                  alignment: "center",
                  bold: true,
                },
                {
                  text: "CESS",
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "center", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                  text: roundToTwo(cessTotal * currencyRate),
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
              ]] : []),

            ...(isTCSAmt ?
              [[
                {
                  text: "",
                  border: [true, false, true, false],
                  alignment: "center",
                  bold: true,
                },
                {
                  text: "TCS",
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "center", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                  text: roundToTwo(tcsAmount),
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
              ]] : []),

            ...(isTDSAmt ?
              [[
                {
                  text: "",
                  border: [true, false, true, false],
                  alignment: "center",
                  bold: true,
                },
                {
                  text: "TDS",
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "center", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                  text: roundToTwo(tdsAmount),
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
              ]] : []),

            ...(isRoundOffAmt ?
              [[
                {
                  text: "",
                  border: [true, false, true, false],
                  alignment: "center",
                  bold: true,
                },
                {
                  text: "Round Off",
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "center", bold: true, },
                { text: "-", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                  text: roundOffAmount >= 0
                    ? "+" + (roundOffAmount || 0)
                    : roundOffAmount || 0,
                  border: [true, false, true, false],
                  alignment: "right",
                  bold: true,
                },
              ]] : []),

            [
              { text: "", alignment: "center", bold: true, },
              { text: "TOTAL", alignment: "right", bold: true, },
              { text: "" },
              {
                text: pdfData?.qtyTotle || "",
                alignment: "right",
                bold: true,
              },
              { text: pdfData?.unit || "", alignment: "center", bold: true, },
              { text: "" },
              { text: roundToTwo((pdfData?.netAmount) * currencyRate), alignment: "right", bold: true, },
            ],
          ]
        }
      }
    ]
  }


  let finalData = [];

  const createInvPdfData = async (invCount: number) => {
    const newInvData = [
      createInvoiceTitleArray(invCount),
      // e-invoice data
      ...eInvoiceTableData,

      // company details
      ...companyDetailsArray,

      // bill to and ship to address details
      {
        table: {
          widths: ["50%", "50%"],
          body: [
            [
              {
                layout: "noBorders",
                table: {
                  widths: ["15%", "30%", "25%", "30%",],
                  body: [
                    [
                      { text: billToName, colSpan: 4 },
                      {},
                      {},
                      {}
                    ],
                    [
                      {
                        text: TrimTextWithLength(
                          pdfData?.billTo?.billingName ? pdfData?.billTo?.billingName : "-",
                          80
                        ),
                        bold: true,
                        colSpan: 4
                      },
                      {},
                      {},
                      {}
                    ],
                    [
                      { text: "Address:" },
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
                          160
                        ),
                        bold: true,
                        colSpan: 3

                      },
                      { text: "" },
                      { text: "" }
                    ],
                    [
                      { text: "GSTIN:" },
                      {
                        text: pdfData?.billTo?.gstNumber
                          ? pdfData?.billTo?.gstNumber
                          : "-",
                        bold: true,
                      },
                      { text: "Place of Supply:" },
                      {
                        text: pdfData?.billToStateCode?.code +
                          " - " +
                          pdfData?.billToState,
                        bold: true,
                      }
                    ],
                    [
                      { text: "Mobile:" },
                      {
                        text: pdfData?.billTo?.phoneNumber
                          ? pdfData?.billTo?.phoneNumber
                          : pdfData?.billTo?.AltPhoneNumber
                            ? pdfData?.billTo?.AltPhoneNumber
                            : "-",
                        bold: true,
                      },
                      { text: "PAN Number:" },
                      {
                        text: pdfData?.billTo?.pancard
                          ? pdfData?.billTo?.pancard
                          : "-",
                        bold: true,
                      }
                    ],
                  ]
                }
              },
              {
                layout: "noBorders",
                table: {
                  widths: ["15%", "30%", "25%", "30%",],
                  body: [
                    [
                      { text: shipToName, colSpan: 4 },
                      {},
                      {},
                      {}
                    ],
                    [
                      {
                        text: TrimTextWithLength(
                          pdfData?.shipTo?.billingName ? pdfData?.shipTo?.billingName : "-",
                          80
                        ),
                        bold: true, colSpan: 4
                      },
                      {},
                      {},
                      {}
                    ],
                    [
                      { text: "Address:" },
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
                          160
                        ),
                        bold: true,
                        colSpan: 3

                      },
                      { text: "" },
                      { text: "" }
                    ],
                    [
                      { text: "GSTIN:" },
                      {
                        text: pdfData?.shipTo?.gstNumber
                          ? pdfData?.shipTo?.gstNumber
                          : "-",
                        bold: true,
                      },
                      { text: "Place of Supply:" },
                      {
                        text: pdfData?.shipToStateCode?.code +
                          " - " +
                          pdfData?.shipToState,
                        bold: true,
                      }
                    ],
                    [
                      { text: "Mobile:" },
                      {
                        text: pdfData?.shipTo?.phoneNumber
                          ? pdfData?.shipTo?.phoneNumber
                          : pdfData?.shipTo?.AltPhoneNumber
                            ? pdfData?.shipTo?.AltPhoneNumber
                            : "-",
                        bold: true,
                      },
                      { text: "PAN Number:" },
                      {
                        text: pdfData?.shipTo?.pancard
                          ? pdfData?.shipTo?.pancard
                          : "-",
                        bold: true,
                      }
                    ],
                  ]
                }
              },
            ]
          ],
        },

      },

      // transport data
      ...transportDataArray,

      // import export data
      ...importExportTable,


      // item table
      ...itemTable,

      // due amount
      ...isDueAmount ? [{
        table: {
          widths: ["88%", "12%"],
          body: [
            [{ text: "Due Amount", alignment: "right", bold: true },
            {
              text: Number(pdfData?.billTo?.ledgerSummary[0]?.closing) < 0
                ? Math.abs(Number(pdfData?.billTo?.ledgerSummary[0]?.closing)) + " DR"
                : Math.abs(Number(pdfData?.billTo?.ledgerSummary[0]?.closing)) + " CR",
              alignment: "right",
              bold: true,
            }]
          ]
        }
      }] : [],

      // hsn tax table
      ...hsnTable,

      // amount in words
      {
        unbreakable: true,
        table: {
          widths: ["100%"],
          body: [
            [{ text: "Total Amount (in words)", border: [true, true, true, false] }],
            [{
              text: netAmountInWord,
              bold: true,
              border: [true, false, true, true]
            }],
          ]
        }
      },

      //   bank details and terms and sign
      ...(await RegularInvoiceTermsSignAndBank(
        isTerm,
        isSign,
        company,
        pdfData
      )),

    ]

    return newInvData;
  };

  for (let x = 0; x < invoiceCopyCount; x++) {
    const con = await createInvPdfData(x + 1);
    finalData.push(...JSON.parse(JSON.stringify(con)));
  }


  const docDefinition: TDocumentDefinitions = {
    images: {
      // logo: "https://chapter1.finance/logo.png",
      sign: "https://as2.ftcdn.net/v2/jpg/01/35/97/83/1000_F_135978399_qplk3WPu7JOA63JPCYVy1fb7MI4nefAL.jpg",
    },
    pageMargins: [20, 20, 20, 30],
    info: InvoicePdfInformation({
      title: pdfData?.invoiceNo + " " + pdfData?.invoiceDate,
    }),
    defaultStyle: RegularInvoicePdfDefaultStyle,
    styles: RegularInvoicePdfCustomStyle,
    footer: InvoicePdfFooter(invoiceCopyCount),
    // content: [
    //   // e-invoice data
    //   ...eInvoiceTableData,
    //   createInvoiceTitleArray(),

    //   // company details
    //   ...companyDetailsArray,

    //   // bill to and ship to address details
    //   {
    //     table: {
    //       widths: ["50%", "50%"],
    //       body: [
    //         [
    //           {
    //             layout: "noBorders",
    //             table: {
    //               widths: ["15%", "30%", "25%", "30%",],
    //               body: [
    //                 [
    //                   { text: billToName, colSpan: 4 },
    //                   {},
    //                   {},
    //                   {}
    //                 ],
    //                 [
    //                   {
    //                     text: TrimTextWithLength(
    //                       pdfData?.billTo?.billingName ? pdfData?.billTo?.billingName : "-",
    //                       80
    //                     ),
    //                     bold: true,
    //                     colSpan: 4
    //                   },
    //                   {},
    //                   {},
    //                   {}
    //                 ],
    //                 [
    //                   { text: "Address:" },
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
    //                       160
    //                     ),
    //                     bold: true,
    //                     colSpan: 3

    //                   },
    //                   { text: "" },
    //                   { text: "" }
    //                 ],
    //                 [
    //                   { text: "GSTIN:" },
    //                   {
    //                     text: pdfData?.billTo?.gstNumber
    //                       ? pdfData?.billTo?.gstNumber
    //                       : "-",
    //                     bold: true,
    //                   },
    //                   { text: "Place of Supply:" },
    //                   {
    //                     text: pdfData?.billToStateCode?.code +
    //                       " - " +
    //                       pdfData?.billToState,
    //                     bold: true,
    //                   }
    //                 ],
    //                 [
    //                   { text: "Mobile:" },
    //                   {
    //                     text: pdfData?.billTo?.phoneNumber
    //                       ? pdfData?.billTo?.phoneNumber
    //                       : pdfData?.billTo?.AltPhoneNumber
    //                         ? pdfData?.billTo?.AltPhoneNumber
    //                         : "-",
    //                     bold: true,
    //                   },
    //                   { text: "PAN Number:" },
    //                   {
    //                     text: pdfData?.billTo?.pancard
    //                       ? pdfData?.billTo?.pancard
    //                       : "-",
    //                     bold: true,
    //                   }
    //                 ],
    //               ]
    //             }
    //           },
    //           {
    //             layout: "noBorders",
    //             table: {
    //               widths: ["15%", "30%", "25%", "30%",],
    //               body: [
    //                 [
    //                   { text: shipToName, colSpan: 4 },
    //                   {},
    //                   {},
    //                   {}
    //                 ],
    //                 [
    //                   {
    //                     text: TrimTextWithLength(
    //                       pdfData?.shipTo?.billingName ? pdfData?.shipTo?.billingName : "-",
    //                       80
    //                     ),
    //                     bold: true, colSpan: 4
    //                   },
    //                   {},
    //                   {},
    //                   {}
    //                 ],
    //                 [
    //                   { text: "Address:" },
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
    //                       160
    //                     ),
    //                     bold: true,
    //                     colSpan: 3

    //                   },
    //                   { text: "" },
    //                   { text: "" }
    //                 ],
    //                 [
    //                   { text: "GSTIN:" },
    //                   {
    //                     text: pdfData?.shipTo?.gstNumber
    //                       ? pdfData?.shipTo?.gstNumber
    //                       : "-",
    //                     bold: true,
    //                   },
    //                   { text: "Place of Supply:" },
    //                   {
    //                     text: pdfData?.shipToStateCode?.code +
    //                       " - " +
    //                       pdfData?.shipToState,
    //                     bold: true,
    //                   }
    //                 ],
    //                 [
    //                   { text: "Mobile:" },
    //                   {
    //                     text: pdfData?.shipTo?.phoneNumber
    //                       ? pdfData?.shipTo?.phoneNumber
    //                       : pdfData?.shipTo?.AltPhoneNumber
    //                         ? pdfData?.shipTo?.AltPhoneNumber
    //                         : "-",
    //                     bold: true,
    //                   },
    //                   { text: "PAN Number:" },
    //                   {
    //                     text: pdfData?.shipTo?.pancard
    //                       ? pdfData?.shipTo?.pancard
    //                       : "-",
    //                     bold: true,
    //                   }
    //                 ],
    //               ]
    //             }
    //           },
    //         ]
    //       ],
    //     },

    //   },

    //   // transport data
    //   ...transportDataArray,

    //   // import export data
    //   ...importExportTable,


    //   // item table
    //   ...itemTable,

    //   // due amount
    //   ...isDueAmount ? [{
    //     table: {
    //       widths: ["88%", "12%"],
    //       body: [
    //         [{ text: "Due Amount", alignment: "right", bold: true },
    //         {
    //           text: Number(pdfData?.billTo?.ledgerSummary[0]?.closing) < 0
    //             ? Math.abs(Number(pdfData?.billTo?.ledgerSummary[0]?.closing)) + " DR"
    //             : Math.abs(Number(pdfData?.billTo?.ledgerSummary[0]?.closing)) + " CR",
    //           alignment: "right",
    //           bold: true,
    //         }]
    //       ]
    //     }
    //   }] : [],

    //   // hsn tax table
    //   ...hsnTable,

    //   // amount in words
    //   {
    //     unbreakable: true,
    //     table: {
    //       widths: ["100%"],
    //       body: [
    //         [{ text: "Total Amount (in words)", border: [true, true, true, false] }],
    //         [{
    //           text: netAmountInWord,
    //           bold: true,
    //           border: [true, false, true, true]
    //         }],
    //       ]
    //     }
    //   },

    //   //   bank details and terms and sign
    //   ...(await RegularInvoiceTermsSignAndBank(
    //     isTerm,
    //     isSign,
    //     company,
    //     pdfData
    //   )),

    // ],
    content: [...finalData],
  };

  return docDefinition;
};
