import { calculateLines, PdfAddress, TrimTextWithLength } from "@/pdfComponents/invoiceUtils";
import * as Yup from "yup";

export const settingInitialValueGeneral = {
  isInventory: false,
  isWareHouse: false,
  isTransporter: false,
  isBroker: false,
  isAltUom: false,
  isJobWork: false,
  isBarcode: false,
};

export const BarcodeInitialValues = {
  labelPaper: "",
  stickerWidth: "",
  stickerHeight: "",
  gapBetweenColumns: "",
  gapBetweenRows: "",
  pageTopMargin: "",
  pageLeftMargin: "",
  pageRightMargin: "",
  pageBottomMargin: "",
  noOfColumns: "",
  noOfRows: "",
  isCompanyName: false,
  isPriceUnable: false,
  isMRPUnable: false,
  isProductNameUnable: false,
};

export const BarcodeSettingsSchema = Yup.object().shape({
  labelPaper: Yup.string().required("Label Paper is required"),
  stickerWidth: Yup.number().required("Sticker Width is required"),
  stickerHeight: Yup.number().required("Sticker Height is required"),
  gapBetweenColumns: Yup.number().required("Gap Between Columns is required"),
  gapBetweenRows: Yup.number().required("Gap Between Rows is required"),
  pageTopMargin: Yup.number().required("Page Top Margin is required"),
  pageLeftMargin: Yup.number().required("Page Left Margin is required"),
  pageRightMargin: Yup.number().required("Page Right Margin is required"),
  pageBottomMargin: Yup.number().required("Page Bottom Margin is required"),
  noOfColumns: Yup.number()
    .required("No. of Columns is required")
    .min(1, "No. of Columns is required"),
  noOfRows: Yup.number()
    .required("No. of Rows is required")
    .min(1, "No. of Rows is required"),
  companyName: Yup.string(),
  isPriceUnable: Yup.boolean(),
  isMRPUnable: Yup.boolean(),
  isProductNameUnable: Yup.boolean(),
});

export const settingInitialValuePrint = {
  invoiceType: "SALES_INVOICE",
  designType: "PORTRAIT_FULL",
  invoiceTitle: "Tax Invoice",
  isInvoiceTitle: true,
  isLogo: false,
  isRemark: false,
  isTax: false,
  isTaxTable: false,
  isPdfType: false,
  isTerm: false,
  isSign: false,
  isMsMe: false,
  isQrCode: false,
  qrCodeString: "",
  invoiceCopyCount: 1,
  logo: null,
  companyLogoUrl: null,
  isDueAmount: false,
};

export const settingValidationSchemaPrint = () => {
  return Yup.object({
    invoiceType: Yup.string().required("Please Select Invoice Type"),

    designType: Yup.string().required("Please Select Design Type"),

    invoiceTitle: Yup.string()
      .when("isInvoiceTitle", {
        is: true,
        then: (schema: Yup.StringSchema) =>
          schema.required("Invoice Title is required"),
      })
      .nullable(),

    isLogo: Yup.boolean(),

    logo: Yup.mixed()
      .nullable()
      .when("isLogo", {
        is: true,
        then: (schema) => schema.required("Logo is required"),
        otherwise: (schema) => schema.nullable(),
      }),

    qrCodeString: Yup.string()
      .when("isQrCode", {
        is: true,
        then: (schema: Yup.StringSchema) =>
          schema.required("UPI Id is required"),
      })
      .nullable(),

    invoiceCopyCount: Yup.number()
      .required("Invoice Copy Count is required")
      .min(1, "Invoice Copy Count is required"),
  });
};

export const calcOtherAddressDetails = ({
  pdfData,
  pdfSingleLineLength,
  addressLength,
  nameLength,
  isMsMe,
}: {
  pdfData: any;
  pdfSingleLineLength: any;
  nameLength: any;
  addressLength: any;
  isMsMe: any;
}) => {
  // bill to
  let billToNameCount = 0;
  let billToAddressCount = 0;
  let billToMobileCount = 0;
  let billToEmailCount = 0;
  let billToGstCount = 0;
  let billToPlaceSupplyCount = 0;
  let billToCountryCount = 0;
  let billToMsMeCount = 0;
  // ship to
  let shipToNameCount = 0;
  let shipToAddressCount = 0;
  let shipToMobileCount = 0;
  let shipToEmailCount = 0;
  let shipToGstCount = 0;
  let shipToPlaceSupplyCount = 0;
  let shipToCountryCount = 0;
  let shipToMsMeCount = 0;
  if (pdfData?.billToName) {
    billToNameCount = calculateLines(
      TrimTextWithLength(
        pdfData?.billToName ? pdfData?.billToName : "-",
        nameLength
      ),
      pdfSingleLineLength
    );
  }
  if (pdfData?.billToAddress) {
    billToAddressCount = calculateLines(
      TrimTextWithLength(
        PdfAddress({
          address: pdfData?.billToAddress
            ? pdfData?.billToAddress?.replace(/\n/g, " ")
            : "",
          city: pdfData?.billToCity ? pdfData?.billToCity : "",
          state: pdfData?.billToState ? pdfData?.billToState : "",
          pinCode: pdfData?.billToPincode ? pdfData?.billToPincode : "",
        }),
        addressLength
      ),
      pdfSingleLineLength
    );
  }
  if (pdfData?.billTo?.phoneNumber || pdfData?.billTo?.AltPhoneNumber) {
    billToMobileCount = 1;
  }
  if (pdfData?.billTo?.email) {
    billToEmailCount = 1;
  }
  if (pdfData?.billTo?.gstNumber) {
    billToGstCount = 1;
  }
  if (pdfData?.billToStateCode?.code) {
    billToPlaceSupplyCount = 1;
  }
  if (pdfData?.billToCountry) {
    billToCountryCount = 1;
  }
  if (pdfData?.billTo?.msmeNumber && isMsMe) {
    billToMsMeCount = 1;
  }
  const billToCount =
    billToNameCount +
    billToAddressCount +
    billToMobileCount +
    billToEmailCount +
    billToGstCount +
    billToPlaceSupplyCount +
    billToMsMeCount +
    billToCountryCount;

  if (pdfData?.shipToName) {
    shipToNameCount = calculateLines(
      TrimTextWithLength(
        pdfData?.shipToName ? pdfData?.shipToName : "-",
        nameLength
      ),
      pdfSingleLineLength
    );
  }
  if (pdfData?.billToAddress) {
    shipToAddressCount = calculateLines(
      TrimTextWithLength(
        PdfAddress({
          address: pdfData?.shipToAddress
            ? pdfData?.shipToAddress?.replace(/\n/g, " ")
            : "",
          city: pdfData?.shipToCity ? pdfData?.shipToCity : "",
          state: pdfData?.shipToState ? pdfData?.shipToState : "",
          pinCode: pdfData?.shipToPincode ? pdfData?.shipToPincode : "",
        }),
        addressLength
      ),
      pdfSingleLineLength
    );
  }
  if (pdfData?.shipTo?.phoneNumber || pdfData?.shipTo?.AltPhoneNumber) {
    shipToMobileCount = 1;
  }
  if (pdfData?.shipTo?.email) {
    shipToEmailCount = 1;
  }
  if (pdfData?.shipTo?.gstNumber) {
    shipToGstCount = 1;
  }
  if (pdfData?.shipToStateCode?.code) {
    shipToPlaceSupplyCount = 1;
  }
  if (pdfData?.shipToCountry) {
    shipToCountryCount = 1;
  }
  if (pdfData?.shipTo?.msmeNumber && isMsMe) {
    shipToMsMeCount = 1;
  }
  const shipToCount =
    shipToNameCount +
    shipToAddressCount +
    shipToMobileCount +
    shipToEmailCount +
    shipToGstCount +
    shipToPlaceSupplyCount +
    shipToMsMeCount +
    shipToCountryCount;

  return Math.max(billToCount, shipToCount);
};

export const calcBillToShipToDetails = ({
  pdfData,
  pdfSingleLineLength,
  addressLength,
  nameLength,
  isMsMe,
}: {
  pdfData: any;
  pdfSingleLineLength: any;
  nameLength: any;
  addressLength: any;
  isMsMe: any;
}) => {
  // bill to
  let billToNameCount = 0;
  let billToAddressCount = 0;
  let billToMobileCount = 0;
  let billToEmailCount = 0;
  let billToGstCount = 0;
  let billToPanCount = 0;
  let billToMsMeCount = 0;
  // ship to
  let shipToNameCount = 0;
  let shipToAddressCount = 0;
  let shipToMobileCount = 0;
  let shipToEmailCount = 0;
  let shipToGstCount = 0;
  let shipToPanCount = 0;
  let shipToMsMeCount = 0;
  if (pdfData?.billToName) {
    billToNameCount = calculateLines(
      TrimTextWithLength(
        pdfData?.billToName ? pdfData?.billToName : "-",
        nameLength
      ),
      pdfSingleLineLength
    );
  }
  if (pdfData?.billToAddress) {
    billToAddressCount = calculateLines(
      TrimTextWithLength(
        PdfAddress({
          address: pdfData?.billToAddress
            ? pdfData?.billToAddress?.replace(/\n/g, " ")
            : "",
          city: pdfData?.billToCity ? pdfData?.billToCity : "",
          state: pdfData?.billToState ? pdfData?.billToState : "",
          pinCode: pdfData?.billToPincode ? pdfData?.billToPincode : "",
        }),
        addressLength
      ),
      pdfSingleLineLength
    );
  }
  if (pdfData?.billTo?.phoneNumber || pdfData?.billTo?.AltPhoneNumber) {
    billToMobileCount = 1;
  }
  if (pdfData?.billTo?.email) {
    billToEmailCount = 1;
  }
  if (pdfData?.billTo?.gstNumber) {
    billToGstCount = 1;
  }
  if (pdfData?.billTo?.msmeNumber && isMsMe) {
    billToMsMeCount = 1;
  }
  const billToCount =
    billToNameCount +
    billToAddressCount +
    billToMobileCount +
    billToEmailCount +
    billToGstCount +
    billToMsMeCount +
    billToPanCount;

  if (pdfData?.shipToName) {
    shipToNameCount = calculateLines(
      TrimTextWithLength(
        pdfData?.shipToName ? pdfData?.shipToName : "-",
        nameLength
      ),
      pdfSingleLineLength
    );
  }
  if (pdfData?.billToAddress) {
    shipToAddressCount = calculateLines(
      TrimTextWithLength(
        PdfAddress({
          address: pdfData?.shipToAddress
            ? pdfData?.shipToAddress?.replace(/\n/g, " ")
            : "",
          city: pdfData?.shipToCity ? pdfData?.shipToCity : "",
          state: pdfData?.shipToState ? pdfData?.shipToState : "",
          pinCode: pdfData?.shipToPincode ? pdfData?.shipToPincode : "",
        }),
        addressLength
      ),
      pdfSingleLineLength
    );
  }
  if (pdfData?.shipTo?.phoneNumber || pdfData?.shipTo?.AltPhoneNumber) {
    shipToMobileCount = 1;
  }
  if (pdfData?.shipTo?.email) {
    shipToEmailCount = 1;
  }
  if (pdfData?.shipTo?.gstNumber) {
    shipToGstCount = 1;
  }
  if (pdfData?.shipTo?.msmeNumber && isMsMe) {
    shipToMsMeCount = 1;
  }
  const shipToCount =
    shipToNameCount +
    shipToAddressCount +
    shipToMobileCount +
    shipToEmailCount +
    shipToGstCount +
    shipToMsMeCount +
    shipToPanCount;

  return Math.max(billToCount, shipToCount);
};

export const calcOtherCalcCount = ({
  pdfData,
  taxableAmount,
  cGSTTotal,
  cessTotal,
  iGSTTotal,
  isIgst,
  roundOffAmount,
  sGSTTotal,
  tcsAmount,
  tdsAmount,
}: {
  pdfData: any;
  isIgst: any;
  taxableAmount: any;
  cGSTTotal: any;
  sGSTTotal: any;
  iGSTTotal: any;
  cessTotal: any;
  roundOffAmount: any;
  tcsAmount: any;
  tdsAmount: any;
}) => {
  let tempCount = 0;
  if (Number(pdfData?.discountAmount || 0) > 0) {
    tempCount = tempCount + 1;
  }
  if (taxableAmount > 0) {
    tempCount = tempCount + 1;
  }
  if (!isIgst && cGSTTotal > 0) {
    tempCount = tempCount + 1;
  }
  if (!isIgst && sGSTTotal > 0) {
    tempCount = tempCount + 1;
  }
  if (isIgst && iGSTTotal > 0) {
    tempCount = tempCount + 1;
  }
  if (cessTotal > 0) {
    tempCount = tempCount + 1;
  }
  // tcs amount
  if (tcsAmount > 0) {
    tempCount = tempCount + 1;
  }
  // tds amount
  if (tdsAmount > 0) {
    tempCount = tempCount + 1;
  }
  if (roundOffAmount != 0) {
    tempCount = tempCount + 1;
  }
  return tempCount;
};

export const addEmptyItemDataArray = ({
  isTax,
  pdfLines,
  totalLines,
  isAcc,
}: {
  isTax: any;
  pdfLines: any;
  totalLines: any;
  isAcc: boolean;
}) => {
  let tempEmptyItemArray: any = [];
  if (isTax && isAcc) {
    for (let i = 0; i < totalLines - pdfLines; i++) {
      tempEmptyItemArray.push([
        {
          text: " ",
          alignment: "center",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: [{ text: " ", bold: true }],
          margin: [4, 0, 4, 0],
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "right",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "right",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "right",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "right",
          bold: true,
          border: [true, false, true, false],
        },
      ]);
    }
  } else if (!isTax && isAcc) {
    for (let i = 0; i < totalLines - pdfLines; i++) {
      tempEmptyItemArray.push([
        {
          text: " ",
          alignment: "center",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: [{ text: " ", bold: true }],
          margin: [4, 0, 4, 0],
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "right",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "right",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "right",
          bold: true,
          border: [true, false, true, false],
        },
      ]);
    }
  } else if (isTax && !isAcc) {
    for (let i = 0; i < totalLines - pdfLines; i++) {
      tempEmptyItemArray.push([
        {
          text: " ",
          alignment: "center",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: [{ text: " ", bold: true }],
          margin: [4, 0, 4, 0],
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "right",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "right",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "center",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "right",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "right",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "right",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "right",
          bold: true,
          border: [true, false, true, false],
        },
      ]);
    }
  } else {
    for (let i = 0; i < totalLines - pdfLines; i++) {
      tempEmptyItemArray.push([
        {
          text: " ",
          alignment: "center",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: [{ text: " ", bold: true }],
          margin: [4, 0, 4, 0],
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "right",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "right",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "center",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "right",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "right",
          bold: true,
          border: [true, false, true, false],
        },
        {
          text: " ",
          alignment: "right",
          bold: true,
          border: [true, false, true, false],
        },
      ]);
    }
  }
  return tempEmptyItemArray;
};
export const addEmptyItemDataArrayNew = ({
  isTax,
  pdfLines,
  totalLines,
  isAcc,
}: {
  isTax: any;
  pdfLines: any;
  totalLines: any;
  isAcc: boolean;
}) => {
  let tempEmptyItemArray: any = [];
  if (isTax && isAcc) {
    for (let i = 0; i < totalLines - pdfLines; i++) {
      tempEmptyItemArray.push([
        {
          text: " ",
          alignment: "center",
          bold: true,
          margin: [4, 0, 0, 0],
          border: [true, false, true, false],
        },
        {
          text: ` `,
          bold: true,
          margin: [4, 0, 0, 0],
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "center",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
      ]);
    }
  } else if (!isTax && isAcc) {
    for (let i = 0; i < totalLines - pdfLines; i++) {
      tempEmptyItemArray.push([
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
      ]);
    }
  } else if (isTax && !isAcc) {
    for (let i = 0; i < totalLines - pdfLines; i++) {
      tempEmptyItemArray.push([
        {
          text: " ",
          alignment: "center",
          bold: true,
          margin: [4, 0, 0, 0],
          border: [true, false, true, false],
        },
        {
          text: ` `,
          bold: true,
          margin: [4, 0, 0, 0],
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "center",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
      ]);
    }
  } else {
    for (let i = 0; i < totalLines - pdfLines; i++) {
      tempEmptyItemArray.push([
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
        {
          text: " ",
          bold: true,
          alignment: "right",
          border: [true, false, true, false],
        },
      ]);
    }
  }
  return tempEmptyItemArray;
};
