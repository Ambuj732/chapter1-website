import { roundToTwo } from "@/lib/calculations/AmountTable";
import { numberToCurrencyWords } from "@/lib/currencyConverter";
import {
  addEmptyItemDataArrayNew,
  calcBillToShipToDetails,
  calcOtherCalcCount,
} from "@/lib/settingUtils";
import {
  calculateLines,
  configurePdfMakeFonts,
  EInvoicePdfTable,
  InvoicePdfFooter,
  InvoicePdfInformation,
  InvoicePdfNewCustomStyle,
  InvoicePdfNewDefaultStyle,
  NewPortraitInvoiceTermsAndSign,
  PdfAddress,
  TrimTextWithLength
} from "@/pdfComponents/invoiceUtils";
import { CurrencyData } from "@/static_data/Statics";
import { CountryCode } from "@/type/interfaces";
import { Content, TDocumentDefinitions } from "pdfmake/interfaces";
export const SalesPurchaseNewPortraitPdf = async ({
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

  let tempIGstItemArray: any = [];
  let tempCSGstItemArray: any = [];

  let tempIGstAdditionalItemArray: any = [];
  let tempCSGstAdditionalItemArray: any = [];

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

  let pdfLines = 0;
  // invoice pdf title set

  if (isInvoiceTitle) {
    pdfLines = pdfLines + 2;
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
  let companyDetailsArray: Content = [];
  let eInvoiceTableData: any = [];
  if (eInvoiceData) {
    pdfLines = pdfLines + 5;
    eInvoiceTableData = await EInvoicePdfTable({
      eInvoiceData: eInvoiceData,
    });
  }

  // -----if logo
  if (isLogo) {
    // 9 for default logo size company details
    const totalCompanyDetailsCount = 9;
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
          widths: ["16%", "64%", "20%"],
          body: [
            [
              {
                image: pdfData?.company?.logo || "logo",
                height: 170,
                width: 170,
                alignment: "center",
              },
              {
                layout: "noBorders",
                style: "smaller",
                margin: [4, 0, 0, 0],
                table: {
                  widths: ["20%", "80%"],
                  body: [
                    [
                      {
                        text: TrimTextWithLength(
                          pdfData?.company?.printName,
                          40
                        ),
                        bold: true,
                        colSpan: 2,
                        style: "bigger",
                      },
                      {},
                    ],
                    [
                      {
                        text: "Address :",
                      },
                      {
                        text: TrimTextWithLength(
                          PdfAddress({
                            address: pdfData?.company?.address
                              ? pdfData?.company?.address?.replace(/\n/g, " ")
                              : "",
                            city: pdfData?.company?.city
                              ? pdfData?.company?.city
                              : "",
                            state: pdfData?.company?.state
                              ? pdfData?.company?.state
                              : "",
                            pinCode: pdfData?.company?.pincode
                              ? pdfData?.company?.pincode
                              : "",
                          }),
                          140
                        ),
                        bold: true,
                      },
                    ],
                    ...(pdfData?.company?.phoneNumber ||
                    pdfData?.company?.AltPhoneNumber
                      ? [
                          [
                            {
                              text: "Mobile No :",
                            },
                            {
                              text: pdfData?.company?.phoneNumber
                                ? pdfData?.company?.phoneNumber
                                : pdfData?.company?.AltPhoneNumber
                                ? pdfData?.company?.AltPhoneNumber
                                : "-",
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                    ...(pdfData?.company?.email
                      ? [
                          [
                            {
                              text: "Email :",
                            },
                            {
                              text: pdfData?.company?.email
                                ? pdfData?.company?.email
                                : "-",
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                    ...(pdfData?.company?.msme && isMsMe
                      ? [
                          [
                            {
                              text: "MSME No :",
                            },
                            {
                              text: pdfData?.company?.msme
                                ? pdfData?.company?.msme
                                : "-",
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                    ...(pdfData?.company?.gstNo
                      ? [
                          [
                            {
                              text: "GSTIN :",
                            },
                            {
                              text: pdfData?.company?.gstNo
                                ? pdfData?.company?.gstNo
                                : "-",
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                    ...(pdfData?.company?.pancard
                      ? [
                          [
                            {
                              text: "Pan No :",
                            },
                            {
                              text: pdfData?.company?.pancard
                                ? pdfData?.company?.pancard
                                : "-",
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                  ],
                },
              },
              {
                margin: [4, 0, 0, 0],
                layout: "noBorders",
                style: "smaller",
                table: {
                  widths: ["50%", "50%"],
                  body: [
                    [
                      {
                        text: "Invoice No :",
                      },
                      {
                        text: pdfData?.invoiceNo ? pdfData?.invoiceNo : "-",
                        bold: true,
                      },
                    ],
                    [
                      {
                        text: "Invoice Date :",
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
                              text: "Due Day :",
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
                                ? "Order No :"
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
                              text: "Order Date :",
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
                              text: "E-way No :",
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
                              text: "E-way Date :",
                            },
                            {
                              text: eWayBillDate,
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                  ],
                },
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
          pinCode: pdfData?.company?.pincode ? pdfData?.company?.pincode : "",
        }),
        160
      ),
      85
    );
    const emailCount = pdfData?.company?.email ? 1 : 0;
    const phoneCount =
      pdfData?.company?.phoneNumber || pdfData?.company?.AltPhoneNumber ? 1 : 0;
    const GstCount = pdfData?.company?.gstNo ? 1 : 0;
    const panCount = pdfData?.company?.pancard ? 1 : 0;
    const msMeCount = pdfData?.company?.msme ? 1 : 0;

    const totalCompanyDetailsCount =
      2 +
      addressLineCount +
      emailCount +
      phoneCount +
      GstCount +
      panCount +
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
    pdfLines =
      pdfLines + Math.max(totalCompanyDetailsCount, invoiceDetailsCount);

    companyDetailsArray = [
      {
        style: "bigger",
        table: {
          widths: ["80%", "20%"],
          body: [
            [
              {
                margin: [4, 0, 0, 0],
                layout: "noBorders",
                style: "smaller",
                table: {
                  widths: ["20%", "80%"],
                  body: [
                    [
                      {
                        text: TrimTextWithLength(
                          pdfData?.company?.printName,
                          60
                        ),
                        bold: true,
                        colSpan: 2,
                        style: "bigger",
                      },
                      {},
                    ],
                    [
                      {
                        text: "Address :",
                      },
                      {
                        text: TrimTextWithLength(
                          PdfAddress({
                            address: pdfData?.company?.address
                              ? pdfData?.company?.address?.replace(/\n/g, " ")
                              : "",
                            city: pdfData?.company?.city
                              ? pdfData?.company?.city
                              : "",
                            state: pdfData?.company?.state
                              ? pdfData?.company?.state
                              : "",
                            pinCode: pdfData?.company?.pincode
                              ? pdfData?.company?.pincode
                              : "",
                          }),
                          160
                        ),
                        bold: true,
                      },
                    ],
                    ...(pdfData?.company?.phoneNumber ||
                    pdfData?.company?.AltPhoneNumber
                      ? [
                          [
                            {
                              text: "Mobile No :",
                            },
                            {
                              text: pdfData?.company?.phoneNumber
                                ? pdfData?.company?.phoneNumber
                                : pdfData?.company?.AltPhoneNumber
                                ? pdfData?.company?.AltPhoneNumber
                                : "-",
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                    ...(pdfData?.company?.email
                      ? [
                          [
                            {
                              text: "Email :",
                            },
                            {
                              text: pdfData?.company?.email
                                ? pdfData?.company?.email
                                : "-",
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                    ...(pdfData?.company?.msme && isMsMe
                      ? [
                          [
                            {
                              text: "MSME No :",
                            },
                            {
                              text: pdfData?.company?.msme
                                ? pdfData?.company?.msme
                                : "-",
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                    ...(pdfData?.company?.gstNo
                      ? [
                          [
                            {
                              text: "GSTIN :",
                            },
                            {
                              text: pdfData?.company?.gstNo
                                ? pdfData?.company?.gstNo
                                : "-",
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                    ...(pdfData?.company?.pancard
                      ? [
                          [
                            {
                              text: "Pan No :",
                            },
                            {
                              text: pdfData?.company?.pancard
                                ? pdfData?.company?.pancard
                                : "-",
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                  ],
                },
              },
              {
                margin: [4, 0, 0, 0],
                layout: "noBorders",
                style: "smaller",
                table: {
                  widths: ["50%", "50%"],
                  body: [
                    [
                      {
                        text: "Invoice No :",
                      },
                      {
                        text: pdfData?.invoiceNo ? pdfData?.invoiceNo : "-",
                        bold: true,
                      },
                    ],
                    [
                      {
                        text: "Invoice Date :",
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
                              text: "Due Day :",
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
                                ? "Order No :"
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
                              text: "Order Date :",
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
                              text: "E-way No :",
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
                              text: "E-way Date :",
                            },
                            {
                              text: eWayBillDate,
                              bold: true,
                            },
                          ],
                        ]
                      : []),
                  ],
                },
              },
            ],
          ],
        },
      },
    ];
  }
  // for bill to and ship to lines calc

  const calcOtherAddressRowCount = calcBillToShipToDetails({
    pdfData: pdfData,
    pdfSingleLineLength: 53,
    nameLength: 53,
    addressLength: 102,
    isMsMe: isMsMe,
  });
  pdfLines = pdfLines + calcOtherAddressRowCount;

  // table items data set
  pdfData?.items?.forEach((item: any, index: any) => {
    //  \n for next line
    const totalItemRow = 1;
    pdfLines = pdfLines + totalItemRow;
    const isAltUom = item?.altUom ? item.uom !== item?.altUom : false;
    const csGstItemData = [
      {
        text: index + 1,
        alignment: "center",
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: TrimTextWithLength(item?.name, 40),
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: item?.hsn,
        bold: true,
        alignment: "center",
        border: [true, false, true, false],
      },
      {
        text: `${isAltUom ? item?.altQty : item?.qty} \n${
          isAltUom ? item?.altUom : item.uom
        }`,
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(parseFloat(item?.rate || 0) * Number(currencyRate)),
        bold: true,
        alignment: "right",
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
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(Number(item?.total || 0) * Number(currencyRate)),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: item?.cgst || 0,
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(
          (Number(item?.cgstAmount) || 0) * Number(currencyRate)
        ),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: item?.sgst || 0,
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(
          (Number(item?.sgstAmount) || 0) * Number(currencyRate)
        ),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(
          (Number(item?.cgstAmount) + Number(item?.sgstAmount) || 0) *
            Number(currencyRate)
        ),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
    ];
    const iGstItemData = [
      {
        text: index + 1,
        alignment: "center",
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: TrimTextWithLength(item?.name, 95),
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: item?.hsn,
        bold: true,
        alignment: "center",
        border: [true, false, true, false],
      },
      {
        text: `${isAltUom ? item?.altQty : item?.qty} \n${
          isAltUom ? item?.altUom : item.uom
        }`,
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(parseFloat(item?.rate || 0) * Number(currencyRate)),
        bold: true,
        alignment: "right",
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
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(Number(item?.total || 0) * Number(currencyRate)),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: item?.igst || 0,
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(
          (Number(item?.igstAmount) || 0) * Number(currencyRate)
        ),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(
          (Number(item?.igstAmount) || 0) * Number(currencyRate)
        ),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
    ];

    const itemTaxArray = [
      {
        text: index + 1,
        alignment: "center",
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: TrimTextWithLength(String(item?.name), 30),
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: item?.hsn,
        bold: true,
        alignment: "center",
        border: [true, false, true, false],
      },
      {
        text: isAltUom ? item?.altQty : item?.qty,
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: isAltUom ? item?.altUom : item.uom,
        bold: true,
        alignment: "center",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(parseFloat(item?.rate || 0) * Number(currencyRate)),
        bold: true,
        alignment: "right",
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
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: item?.igst || 0,
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(Number(item?.total || 0) * Number(currencyRate)),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      // {
      //   text: roundToTwo(
      //     (Number(item?.igstAmount) || 0) * Number(currencyRate)
      //   ),
      //   bold: true,
      //   alignment: "right",
      //   border: [true, false, true, false],
      // },
    ];
    const itemWithoutTaxArray = [
      {
        text: index + 1,
        alignment: "center",
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: TrimTextWithLength(item?.name, 50),
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: item?.hsn,
        bold: true,
        alignment: "center",
        border: [true, false, true, false],
      },
      {
        text: isAltUom ? item?.altQty : item?.qty,
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: isAltUom ? item?.altUom : item.uom,
        bold: true,
        alignment: "center",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(parseFloat(item?.rate || 0) * Number(currencyRate)),
        bold: true,
        alignment: "right",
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
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(Number(item?.total || 0) * Number(currencyRate)),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
    ];

    const accItemTaxArray = [
      {
        text: index + 1,
        alignment: "center",
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: TrimTextWithLength(item?.name, 55),
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: item?.hsn,
        bold: true,
        alignment: "center",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(parseFloat(item?.rate || 0) * Number(currencyRate)),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: item?.igst || 0,
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(Number(item?.total || 0) * Number(currencyRate)),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      // {
      //   text: roundToTwo(
      //     (Number(item?.igstAmount) || 0) * Number(currencyRate)
      //   ),
      //   bold: true,
      //   alignment: "right",
      //   border: [true, false, true, false],
      // },
    ];
    const accItemWithoutTaxArray = [
      {
        text: index + 1,
        alignment: "center",
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: TrimTextWithLength(item?.name, 80),
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: item?.hsn,
        bold: true,
        alignment: "center",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(parseFloat(item?.rate || 0) * Number(currencyRate)),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(Number(item?.total || 0) * Number(currencyRate)),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
    ];

    tempItemTaxArray.push(itemTaxArray);
    tempItemWithoutTaxArray.push(itemWithoutTaxArray);

    tempAccItemTaxArray.push(accItemTaxArray);
    tempAccItemWithoutTaxArray.push(accItemWithoutTaxArray);

    tempIGstItemArray.push(iGstItemData);
    tempCSGstItemArray.push(csGstItemData);
    tempTaxableAmount += parseFloat(item?.total || 0);
    tempTaxTotal +=
      parseFloat(item?.total || 0) + parseFloat(item?.igstAmount || 0);
  });

  // table additional items data set
  pdfData?.additionalupper?.forEach((item: any) => {
    pdfLines = pdfLines + 1;
    const csGstAdditionalItemData = [
      {
        text: "",
        alignment: "center",
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: `Add : ${TrimTextWithLength(item?.name, 20)} ${
          item?.rateType == "FIXED" ? "" : "(" + item?.rate + "%" + ")"
        }`,
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "center",
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(Number(item?.total) * Number(currencyRate)),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: item?.cgst || 0,
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(Number(item?.cgstAmount || 0) * Number(currencyRate)),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: item?.sgst || 0,
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(Number(item?.sgstAmount || 0) * Number(currencyRate)),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(
          (Number(item?.cgstAmount) + Number(item?.sgstAmount || 0)) *
            Number(currencyRate)
        ),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
    ];
    const iGstAdditionalItemData = [
      {
        text: "",
        alignment: "center",
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: `Add : ${TrimTextWithLength(item?.name, 50)} ${
          item?.rateType == "FIXED" ? "" : "(" + item?.rate + "%" + ")"
        }`,
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "center",
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(Number(item?.total) * Number(currencyRate)),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: item?.igst || 0,
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(Number(item?.igstAmount || 0) * Number(currencyRate)),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(Number(item?.igstAmount || 0) * Number(currencyRate)),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
    ];

    const additionalItemTaxDataArray = [
      {
        text: "",
        alignment: "center",
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: `Add : ${TrimTextWithLength(item?.name, 50)} ${
          item?.rateType == "FIXED" ? "" : "(" + item?.rate + "%" + ")"
        }`,
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "center",
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: item?.igst || 0,
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(Number(item?.total) * Number(currencyRate)),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      // {
      //   text: roundToTwo(Number(item?.igstAmount || 0) * Number(currencyRate)),
      //   bold: true,
      //   alignment: "right",
      //   border: [true, false, true, false],
      // },
    ];
    const additionalItemWithoutTaxDataArray = [
      {
        text: "",
        alignment: "center",
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: `Add : ${TrimTextWithLength(item?.name, 55)} ${
          item?.rateType == "FIXED" ? "" : "(" + item?.rate + "%" + ")"
        }`,
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "center",
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      // {
      //   text: roundToTwo(Number(item?.total) * Number(currencyRate)),
      //   bold: true,
      //   alignment: "right",
      //   border: [true, false, true, false],
      // },
    ];

    const additionalAccItemTaxDataArray = [
      {
        text: "",
        alignment: "center",
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: `Add : ${TrimTextWithLength(item?.name, 50)} ${
          item?.rateType == "FIXED" ? "" : "(" + item?.rate + "%" + ")"
        }`,
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "center",
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },

      {
        text: item?.igst || 0,
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      {
        text: roundToTwo(Number(item?.total) * Number(currencyRate)),
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      // {
      //   text: roundToTwo(Number(item?.igstAmount || 0) * Number(currencyRate)),
      //   bold: true,
      //   alignment: "right",
      //   border: [true, false, true, false],
      // },
    ];
    const additionalAccItemWithoutTaxDataArray = [
      {
        text: "",
        alignment: "center",
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: `Add : ${TrimTextWithLength(item?.name, 70)} ${
          item?.rateType == "FIXED" ? "" : "(" + item?.rate + "%" + ")"
        }`,
        bold: true,
        margin: [4, 0, 0, 0],
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "center",
        border: [true, false, true, false],
      },
      {
        text: "",
        bold: true,
        alignment: "right",
        border: [true, false, true, false],
      },
      // {
      //   text: roundToTwo(Number(item?.total) * Number(currencyRate)),
      //   bold: true,
      //   alignment: "right",
      //   border: [true, false, true, false],
      // },
    ];

    tempIGstAdditionalItemArray.push(iGstAdditionalItemData);
    tempCSGstAdditionalItemArray.push(csGstAdditionalItemData);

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
  // transport data set
  const transportDataArray = isTransport
    ? [
        {
          style: "smaller",
          table: {
            widths: ["15%", "35%", "15%", "35%"],
            body: [
              [
                { text: "Transporter :", margin: [4, 0, 4, 0] },
                {
                  text: pdfData?.transport?.name
                    ? pdfData?.transport?.name
                    : "-",
                  bold: true,
                  margin: [4, 0, 4, 0],
                  colSpan: 3,
                },
                {},
                {},
              ],
              [
                {
                  text: "Vehicle No :",
                  margin: [4, 0, 4, 0],
                },
                {
                  text: pdfData?.vehicleNo ? pdfData?.vehicleNo : "-",
                  bold: true,
                  margin: [4, 0, 4, 0],
                },
                {
                  text: "Transport Mode :",
                  margin: [4, 0, 4, 0],
                },
                {
                  text: pdfData?.transportMode ? pdfData?.transportMode : "-",
                  bold: true,
                  margin: [4, 0, 4, 0],
                },
              ],
              [
                {
                  text: "LR No :",
                  margin: [4, 0, 4, 0],
                },
                {
                  text: pdfData?.lrNo ? pdfData?.lrNo : "-",
                  bold: true,
                  margin: [4, 0, 4, 0],
                },
                {
                  text: "LR Date :",
                  margin: [4, 0, 4, 0],
                },
                {
                  text: pdfData?.lrDate ? pdfData?.lrDate : "-",
                  bold: true,
                  margin: [4, 0, 4, 0],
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
    ...(!isIGst && cGSTTotal > 0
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
    ...(!isIGst && sGSTTotal > 0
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
    ...(isIGst && iGSTTotal > 0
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

  // place of supply
  pdfLines = pdfLines + 1;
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
    isIgst: isIGst,
    roundOffAmount: roundOffAmount,
    sGSTTotal: sGSTTotal,
    tdsAmount: tdsAmount,
    tcsAmount: tcsAmount,
  });
  pdfLines = pdfLines + Math.max(5, otherCalcRow) + 2; //+5 +2 for amount is words & total amount & narration & bank details

  // terms and conditions space = 12 lines + 3 for item table header and footer
  pdfLines = pdfLines + 12 + 3;

  // for import and export data

  let importExportTable: any = [];
  if (isImportExport) {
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

  // empty lines into item table
  let tempEmptyItemArray: any = [];
  if (pdfLines < 62) {
    tempEmptyItemArray = addEmptyItemDataArrayNew({
      isTax: isTax,
      pdfLines: pdfLines,
      totalLines: 62,
      isAcc: isAcc,
    });
  }
  const subTotal = roundToTwo(tempTaxableAmount + tempAdditionalTaxableAmount);
  let itemTableArray: Content[] = [];
  if (isTax && isAcc) {
    // account
    // for isTax && isAcc
    itemTableArray = [
      {
        style: "itemTable",
        table: {
          widths: ["3%", "57%", "10%", "10%", "10%", "10%"],
          headerRows: 1,
          body: [
            [
              { text: "No", alignment: "center", bold: true },
              {
                text: "Description",

                alignment: "center",
                bold: true,
              },
              { text: "HSN/SAC", alignment: "center", bold: true },
              { text: "Rate", alignment: "center", bold: true },
              { text: "Tax", alignment: "center", bold: true },
              {
                text: "Taxable Value",

                alignment: "center",
                bold: true,
              },
              // { text: "Total", alignment: "center", bold: true },
            ],
            // account items
            ...tempAccItemTaxArray,
            ...tempAccAdditionalItemTaxArray,
            ...tempEmptyItemArray,
            // total
            [
              { text: "Total", bold: true, colSpan: 3, alignment: "right" },
              { text: "" },
              { text: "" },
              { text: "" },
              { text: "" },
              {
                text: roundToTwo(subTotal * Number(currencyRate)),
                bold: true,
                alignment: "right",
              },
              // {
              //   text: roundToTwo(
              //     parseFloat(pdfData?.igstAmount || 0) * Number(currencyRate)
              //   ),
              //   bold: true,
              //   alignment: "right",
              // },
            ],
          ],
        },
      },
    ];
  } else if (!isTax && isAcc) {
    // account
    // for !isTax && isAcc
    itemTableArray = [
      {
        style: "itemTable",
        table: {
          widths: ["3%", "67%", "10%", "10%", "10%"],
          headerRows: 1,
          body: [
            [
              { text: "No", alignment: "center", bold: true },
              {
                text: "Description",

                alignment: "center",
                bold: true,
              },
              { text: "HSN/SAC", alignment: "center", bold: true },
              { text: "Rate", alignment: "center", bold: true },
              {
                text: "Taxable Value",

                alignment: "center",
                bold: true,
              },
            ],
            // account items
            ...tempAccItemWithoutTaxArray,
            ...tempAccAdditionalItemWithoutTaxArray,
            ...tempEmptyItemArray,
            [
              { text: "Total", bold: true, colSpan: 3, alignment: "right" },
              { text: "" },
              { text: "" },
              { text: "" },
              {
                text: roundToTwo(subTotal * Number(currencyRate)),
                bold: true,
                alignment: "right",
              },
            ],
          ],
        },
      },
    ];
  } else if (isTax && !isAcc) {
    // item
    // for isTax && !isAcc
    itemTableArray = [
      {
        style: "itemTable",
        table: {
          widths: [
            "3%",
            "32%",
            "10%",
            "10%",
            "5%",
            "10%",
            "10%",
            "10%",
            "10%",
            // "10%",
          ],
          headerRows: 1,
          body: [
            [
              { text: "No", alignment: "center", bold: true },
              {
                text: "Description",

                alignment: "center",
                bold: true,
              },
              { text: "HSN/SAC", alignment: "center", bold: true },
              { text: "Qty", alignment: "center", bold: true },
              { text: "Unit", alignment: "center", bold: true },
              { text: "Rate", alignment: "center", bold: true },
              { text: "Discount", alignment: "center", bold: true },
              { text: "Tax", alignment: "center", bold: true },
              {
                text: "Taxable Value",

                alignment: "center",
                bold: true,
              },
              // { text: "Total", alignment: "center", bold: true },
            ],
            ...tempItemTaxArray,
            ...tempAdditionalItemTaxArray,
            ...tempEmptyItemArray,
            // ...tempCSGstItemArray,
            // ...tempCSGstAdditionalItemArray,
            // ...tempEmptyItemArray,
            [
              { text: "Total", bold: true, colSpan: 3, alignment: "right" },
              { text: "" },
              { text: "" },
              { text: pdfData?.qtyTotle, bold: true, alignment: "right" },
              { text: "" },
              { text: "" },
              { text: "" },
              { text: "" },
              {
                text: roundToTwo(subTotal * Number(currencyRate)),
                bold: true,
                alignment: "right",
              },
              // {
              //   text: roundToTwo(
              //     parseFloat(pdfData?.igstAmount || 0) * Number(currencyRate)
              //   ),
              //   bold: true,
              //   alignment: "right",
              // },
            ],
          ],
        },
      },
    ];
  } else {
    // item
    // for !isTax && !isAcc
    itemTableArray = [
      {
        style: "itemTable",
        table: {
          widths: ["3%", "42%", "10%", "10%", "5%", "10%", "10%", "10%"],
          headerRows: 1,
          body: [
            [
              { text: "No", alignment: "center", bold: true },
              {
                text: "Description",

                alignment: "center",
                bold: true,
              },
              { text: "HSN/SAC", alignment: "center", bold: true },
              { text: "Qty", alignment: "center", bold: true },
              { text: "Unit", alignment: "center", bold: true },
              { text: "Rate", alignment: "center", bold: true },
              { text: "Discount", alignment: "center", bold: true },
              {
                text: "Taxable Value",

                alignment: "center",
                bold: true,
              },
            ],
            ...tempItemWithoutTaxArray,
            ...tempAdditionalItemWithoutTaxArray,
            ...tempEmptyItemArray,
            // ...tempIGstItemArray,
            // ...tempIGstAdditionalItemArray,
            // ...tempEmptyItemArray,
            [
              { text: "Total", bold: true, colSpan: 3, alignment: "right" },
              { text: "" },
              { text: "" },
              { text: pdfData?.qtyTotle, bold: true, alignment: "right" },
              { text: "" },
              { text: "" },
              { text: "" },
              {
                text: roundToTwo(subTotal * Number(currencyRate)),
                bold: true,
                alignment: "right",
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
      // e-invoice data
      ...eInvoiceTableData,

      // company details
      ...companyDetailsArray,

      // transport data
      ...transportDataArray,

      // import export data
      ...importExportTable,

      //   bill to and ship to address details
      {
        table: {
          widths: ["50%", "50%"],
          body: [
            [
              // bill to address details
              {
                layout: "noBorders",
                table: {
                  widths: ["17%", "83%"],
                  body: [
                    [
                      { text: billToName, margin: [4, 0, 4, 0] },
                      {
                        text: TrimTextWithLength(
                          pdfData?.billTo?.billingName ? pdfData?.billTo?.billingName : "-",
                          53
                        ),
                        bold: true,
                      },
                    ],
                    [
                      { text: "Address :", margin: [4, 0, 4, 0] },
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
                          102
                        ),
                        bold: true,
                      },
                    ],
                    ...(pdfData?.billTo?.phoneNumber ||
                    pdfData?.billTo?.AltPhoneNumber
                      ? [
                          [
                            {
                              text: "Mobile No :",
                              margin: [4, 0, 4, 0],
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
                              text: "Email :",
                              margin: [4, 0, 4, 0],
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
                              text: "GSTIN :",
                              margin: [4, 0, 4, 0],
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
                    ...(pdfData?.billTo?.msmeNumber && isMsMe
                      ? [
                          [
                            {
                              text: "MSME No :",
                              margin: [4, 0, 4, 0],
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
              },
              // ship to address details
              {
                layout: "noBorders",
                table: {
                  widths: ["17%", "83%"],
                  body: [
                    [
                      {
                        text: shipToName,
                        margin: [4, 0, 4, 0],
                      },
                      {
                        text: TrimTextWithLength(
                          pdfData?.shipTo?.billingName ? pdfData?.shipTo?.billingName : "-",
                          53
                        ),
                        bold: true,
                      },
                    ],
                    [
                      {
                        text: "Address :",
                        margin: [4, 0, 4, 0],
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
                          102
                        ),
                        bold: true,
                      },
                    ],
                    ...(pdfData?.shipTo?.phoneNumber ||
                    pdfData?.shipTo?.AltPhoneNumber
                      ? [
                          [
                            {
                              text: "Mobile No :",
                              margin: [4, 0, 4, 0],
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
                              text: "Email :",
                              margin: [4, 0, 4, 0],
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
                              text: "GSTIN :",
                              margin: [4, 0, 4, 0],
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
                    ...(pdfData?.shipTo?.msmeNumber && isMsMe
                      ? [
                          [
                            {
                              text: "MSME No :",
                              margin: [4, 0, 4, 0],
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
              },
            ],
          ],
        },
      },

      //   place of supply
      {
        table: {
          widths: ["30%", "20%", "30%", "20%"],
          body: [
            [
              {
                layout: "noBorders",
                table: {
                  widths: ["42%", "58%"],
                  body: [
                    [
                      {
                        margin: [4, 0, 4, 0],
                        text: "Place of Supply :",
                      },
                      {
                        margin: [4, 0, 4, 0],
                        text:
                          pdfData?.billToStateCode?.code +
                          " - " +
                          pdfData?.billToState,
                        bold: true,
                        alignment: "right",
                      },
                    ],
                  ],
                },
              },
              {
                layout: "noBorders",
                table: {
                  widths: ["35%", "65%"],
                  body: [
                    [
                      {
                        margin: [4, 0, 4, 0],
                        text: "Country :",
                      },
                      {
                        margin: [4, 0, 4, 0],
                        text: pdfData?.shipToCountry
                          ? pdfData?.shipToCountry
                          : "India",
                        bold: true,
                        alignment: "right",
                      },
                    ],
                  ],
                },
              },
              {
                layout: "noBorders",
                table: {
                  widths: ["42%", "58%"],
                  body: [
                    [
                      {
                        margin: [4, 0, 4, 0],
                        text: "Place of Supply :",
                      },
                      {
                        margin: [4, 0, 4, 0],
                        text:
                          pdfData?.shipToStateCode?.code +
                          " - " +
                          pdfData?.shipToState,
                        bold: true,
                        alignment: "right",
                      },
                    ],
                  ],
                },
              },
              {
                layout: "noBorders",
                table: {
                  widths: ["35%", "65%"],
                  body: [
                    [
                      {
                        margin: [4, 0, 4, 0],
                        text: "Country :",
                      },
                      {
                        margin: [4, 0, 4, 0],
                        text: pdfData?.shipToCountry
                          ? pdfData?.shipToCountry
                          : "India",
                        bold: true,
                        alignment: "right",
                      },
                    ],
                  ],
                },
              },
            ],
          ],
        },
      },

      // item table
      ...itemTableArray,

      // bank details and amount calculation
      {
        table: {
          widths: ["60%", "40%"],
          body: [
            // bank detail title and sub total
            [
              {
                text: "Bank Details",
                bold: true,
                margin: [4, 0, 4, 0],
              },
              {
                layout: "noBorders",
                table: {
                  widths: ["20%", "80%"],
                  body: [
                    [
                      { text: "Sub Total", margin: [4, 0, 4, 0] },
                      {
                        text: subTotal * Number(currencyRate),
                        bold: true,
                        alignment: "right",
                      },
                    ],
                  ],
                },
              },
            ],
            [
              {
                rowSpan: 2,
                layout: "noBorders",
                table: {
                  widths: ["25%", "25%", "25%", "25%"],
                  body: [
                    [
                      { text: "A/C Holder Name :", margin: [4, 0, 0, 0] },
                      {
                        text: pdfData?.bankAccHolderName
                          ? pdfData?.bankAccHolderName
                          : "-",
                        bold: true,
                        colSpan: 3,
                      },
                      {},
                      {},
                    ],
                    [
                      { text: "Bank Name :", margin: [4, 0, 0, 0] },
                      {
                        text: pdfData?.bankName ? pdfData?.bankName : "-",
                        bold: true,
                      },
                      { text: "IFSC Code :" },
                      {
                        text: pdfData?.bankIfsc ? pdfData?.bankIfsc : "-",
                        bold: true,
                      },
                    ],
                    [
                      { text: "A/C No :", margin: [4, 0, 0, 0] },
                      {
                        text: pdfData?.bankAccNo ? pdfData?.bankAccNo : "-",
                        bold: true,
                      },
                      { text: "SWIFT Code" },
                      {
                        text: pdfData?.bankSwiftCode
                          ? pdfData?.bankSwiftCode
                          : "-",
                        bold: true,
                      },
                    ],
                  ],
                },
              },
              {
                layout: "noBorders",
                table: {
                  widths: ["25%", "75%"],
                  body: calTableData?.length > 0 ? calTableData : [[" ", " "]],
                },
              },
            ],
            [
              {
                text: "",
              },
              {
                layout: "noBorders",
                table: {
                  widths: ["30%", "70%"],
                  body: [
                    [
                      {
                        text: "Total Amount",
                        margin: [4, 0, 4, 0],
                        bold: true,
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
              },
            ],
          ],
        },
      },

      //   amount in words
      {
        unbreakable: true,
        table: {
          widths: ["15%", "85%"],
          body: [
            [
              {
                margin: [4, 0, 0, 0],
                text: "Amount in words :",
              },
              {
                margin: [4, 0, 0, 0],
                text: netAmountInWord,
                bold: true,
              },
            ],
          ],
        },
      },

      //   Narration Note
      {
        unbreakable: true,
        table: {
          widths: ["15%", "85%"],
          body: [
            [
              {
                margin: [4, 0, 0, 0],
                text: "Narration / Note :",
              },
              {
                margin: [4, 0, 0, 0],
                text: pdfData?.narration ? pdfData?.narration : "",
                bold: true,
              },
            ],
          ],
        },
      },
      //   terms
      ...(await NewPortraitInvoiceTermsAndSign(
        isTerm,
        isSign,
        company,
        pdfData
      )),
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
      width: 1296,
      height: 1800,
    },
    info: InvoicePdfInformation({
      title: pdfData?.invoiceNo + " " + pdfData?.invoiceDate,
    }),
    defaultStyle: InvoicePdfNewDefaultStyle,
    styles: InvoicePdfNewCustomStyle,
    footer: InvoicePdfFooter(invoiceCopyCount),
    // content: [
    //   // title
    //   ...createInvoiceTitleArray(invoiceCopyCount),
    //   // e-invoice data
    //   ...eInvoiceTableData,

    //   // company details
    //   ...companyDetailsArray,

    //   // transport data
    //   ...transportDataArray,

    //   // import export data
    //   ...importExportTable,

    //   //   bill to and ship to address details
    //   {
    //     table: {
    //       widths: ["50%", "50%"],
    //       body: [
    //         [
    //           // bill to address details
    //           {
    //             layout: "noBorders",
    //             table: {
    //               widths: ["17%", "83%"],
    //               body: [
    //                 [
    //                   { text: billToName, margin: [4, 0, 4, 0] },
    //                   {
    //                     text: TrimTextWithLength(
    //                       pdfData?.billTo?.billingName ? pdfData?.billTo?.billingName : "-",
    //                       53
    //                     ),
    //                     bold: true,
    //                   },
    //                 ],
    //                 [
    //                   { text: "Address :", margin: [4, 0, 4, 0] },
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
    //                       102
    //                     ),
    //                     bold: true,
    //                   },
    //                 ],
    //                 ...(pdfData?.billTo?.phoneNumber ||
    //                 pdfData?.billTo?.AltPhoneNumber
    //                   ? [
    //                       [
    //                         {
    //                           text: "Mobile No :",
    //                           margin: [4, 0, 4, 0],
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
    //                           text: "Email :",
    //                           margin: [4, 0, 4, 0],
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
    //                           text: "GSTIN :",
    //                           margin: [4, 0, 4, 0],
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
    //                 ...(pdfData?.billTo?.msmeNumber && isMsMe
    //                   ? [
    //                       [
    //                         {
    //                           text: "MSME No :",
    //                           margin: [4, 0, 4, 0],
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
    //           },
    //           // ship to address details
    //           {
    //             layout: "noBorders",
    //             table: {
    //               widths: ["17%", "83%"],
    //               body: [
    //                 [
    //                   {
    //                     text: shipToName,
    //                     margin: [4, 0, 4, 0],
    //                   },
    //                   {
    //                     text: TrimTextWithLength(
    //                       pdfData?.shipTo?.billingName ? pdfData?.shipTo?.billingName : "-",
    //                       53
    //                     ),
    //                     bold: true,
    //                   },
    //                 ],
    //                 [
    //                   {
    //                     text: "Address :",
    //                     margin: [4, 0, 4, 0],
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
    //                       102
    //                     ),
    //                     bold: true,
    //                   },
    //                 ],
    //                 ...(pdfData?.shipTo?.phoneNumber ||
    //                 pdfData?.shipTo?.AltPhoneNumber
    //                   ? [
    //                       [
    //                         {
    //                           text: "Mobile No :",
    //                           margin: [4, 0, 4, 0],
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
    //                           text: "Email :",
    //                           margin: [4, 0, 4, 0],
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
    //                           text: "GSTIN :",
    //                           margin: [4, 0, 4, 0],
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
    //                 ...(pdfData?.shipTo?.msmeNumber && isMsMe
    //                   ? [
    //                       [
    //                         {
    //                           text: "MSME No :",
    //                           margin: [4, 0, 4, 0],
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
    //           },
    //         ],
    //       ],
    //     },
    //   },

    //   //   place of supply
    //   {
    //     table: {
    //       widths: ["30%", "20%", "30%", "20%"],
    //       body: [
    //         [
    //           {
    //             layout: "noBorders",
    //             table: {
    //               widths: ["42%", "58%"],
    //               body: [
    //                 [
    //                   {
    //                     margin: [4, 0, 4, 0],
    //                     text: "Place of Supply :",
    //                   },
    //                   {
    //                     margin: [4, 0, 4, 0],
    //                     text:
    //                       pdfData?.billToStateCode?.code +
    //                       " - " +
    //                       pdfData?.billToState,
    //                     bold: true,
    //                     alignment: "right",
    //                   },
    //                 ],
    //               ],
    //             },
    //           },
    //           {
    //             layout: "noBorders",
    //             table: {
    //               widths: ["35%", "65%"],
    //               body: [
    //                 [
    //                   {
    //                     margin: [4, 0, 4, 0],
    //                     text: "Country :",
    //                   },
    //                   {
    //                     margin: [4, 0, 4, 0],
    //                     text: pdfData?.shipToCountry
    //                       ? pdfData?.shipToCountry
    //                       : "India",
    //                     bold: true,
    //                     alignment: "right",
    //                   },
    //                 ],
    //               ],
    //             },
    //           },
    //           {
    //             layout: "noBorders",
    //             table: {
    //               widths: ["42%", "58%"],
    //               body: [
    //                 [
    //                   {
    //                     margin: [4, 0, 4, 0],
    //                     text: "Place of Supply :",
    //                   },
    //                   {
    //                     margin: [4, 0, 4, 0],
    //                     text:
    //                       pdfData?.shipToStateCode?.code +
    //                       " - " +
    //                       pdfData?.shipToState,
    //                     bold: true,
    //                     alignment: "right",
    //                   },
    //                 ],
    //               ],
    //             },
    //           },
    //           {
    //             layout: "noBorders",
    //             table: {
    //               widths: ["35%", "65%"],
    //               body: [
    //                 [
    //                   {
    //                     margin: [4, 0, 4, 0],
    //                     text: "Country :",
    //                   },
    //                   {
    //                     margin: [4, 0, 4, 0],
    //                     text: pdfData?.shipToCountry
    //                       ? pdfData?.shipToCountry
    //                       : "India",
    //                     bold: true,
    //                     alignment: "right",
    //                   },
    //                 ],
    //               ],
    //             },
    //           },
    //         ],
    //       ],
    //     },
    //   },

    //   // item table
    //   ...itemTableArray,

    //   // bank details and amount calculation
    //   {
    //     table: {
    //       widths: ["60%", "40%"],
    //       body: [
    //         // bank detail title and sub total
    //         [
    //           {
    //             text: "Bank Details",
    //             bold: true,
    //             margin: [4, 0, 4, 0],
    //           },
    //           {
    //             layout: "noBorders",
    //             table: {
    //               widths: ["20%", "80%"],
    //               body: [
    //                 [
    //                   { text: "Sub Total", margin: [4, 0, 4, 0] },
    //                   {
    //                     text: subTotal * Number(currencyRate),
    //                     bold: true,
    //                     alignment: "right",
    //                   },
    //                 ],
    //               ],
    //             },
    //           },
    //         ],
    //         [
    //           {
    //             rowSpan: 2,
    //             layout: "noBorders",
    //             table: {
    //               widths: ["25%", "25%", "25%", "25%"],
    //               body: [
    //                 [
    //                   { text: "A/C Holder Name :", margin: [4, 0, 0, 0] },
    //                   {
    //                     text: pdfData?.bankAccHolderName
    //                       ? pdfData?.bankAccHolderName
    //                       : "-",
    //                     bold: true,
    //                     colSpan: 3,
    //                   },
    //                   {},
    //                   {},
    //                 ],
    //                 [
    //                   { text: "Bank Name :", margin: [4, 0, 0, 0] },
    //                   {
    //                     text: pdfData?.bankName ? pdfData?.bankName : "-",
    //                     bold: true,
    //                   },
    //                   { text: "IFSC Code :" },
    //                   {
    //                     text: pdfData?.bankIfsc ? pdfData?.bankIfsc : "-",
    //                     bold: true,
    //                   },
    //                 ],
    //                 [
    //                   { text: "A/C No :", margin: [4, 0, 0, 0] },
    //                   {
    //                     text: pdfData?.bankAccNo ? pdfData?.bankAccNo : "-",
    //                     bold: true,
    //                   },
    //                   { text: "SWIFT Code" },
    //                   {
    //                     text: pdfData?.bankSwiftCode
    //                       ? pdfData?.bankSwiftCode
    //                       : "-",
    //                     bold: true,
    //                   },
    //                 ],
    //               ],
    //             },
    //           },
    //           {
    //             layout: "noBorders",
    //             table: {
    //               widths: ["25%", "75%"],
    //               body: calTableData?.length > 0 ? calTableData : [[" ", " "]],
    //             },
    //           },
    //         ],
    //         [
    //           {
    //             text: "",
    //           },
    //           {
    //             layout: "noBorders",
    //             table: {
    //               widths: ["30%", "70%"],
    //               body: [
    //                 [
    //                   {
    //                     text: "Total Amount",
    //                     margin: [4, 0, 4, 0],
    //                     bold: true,
    //                   },
    //                   {
    //                     text: pdfData?.netAmount * Number(currencyRate),
    //                     bold: true,
    //                     alignment: "right",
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
    //           },
    //         ],
    //       ],
    //     },
    //   },

    //   //   amount in words
    //   {
    //     unbreakable: true,
    //     table: {
    //       widths: ["15%", "85%"],
    //       body: [
    //         [
    //           {
    //             margin: [4, 0, 0, 0],
    //             text: "Amount in words :",
    //           },
    //           {
    //             margin: [4, 0, 0, 0],
    //             text: netAmountInWord,
    //             bold: true,
    //           },
    //         ],
    //       ],
    //     },
    //   },

    //   //   Narration Note
    //   {
    //     unbreakable: true,
    //     table: {
    //       widths: ["15%", "85%"],
    //       body: [
    //         [
    //           {
    //             margin: [4, 0, 0, 0],
    //             text: "Narration / Note :",
    //           },
    //           {
    //             margin: [4, 0, 0, 0],
    //             text: pdfData?.narration ? pdfData?.narration : "",
    //             bold: true,
    //           },
    //         ],
    //       ],
    //     },
    //   },
    //   //   terms
    //   ...(await NewPortraitInvoiceTermsAndSign(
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
