import { createCanvas } from "canvas";
import htmlToPdfmake from "html-to-pdfmake";
import JsBarcode from "jsbarcode";
import pdfMake from "pdfmake/build/pdfmake";
import {
  Content,
  Style,
  StyleDictionary,
  TDocumentDefinitions,
  TDocumentInformation,
  TableLayout,
} from "pdfmake/interfaces";
import { ToWords } from "to-words";

export function printPdfInSamePage(docDefinition: TDocumentDefinitions) {
  pdfMake.createPdf(docDefinition).getBlob((blob) => {
    const pdfURL = URL.createObjectURL(blob);

    const iframe = document.createElement("iframe");
    iframe.style.position = "absolute";
    iframe.style.width = "0%";
    iframe.style.height = "0%";
    iframe.style.border = "none";
    iframe.style.visibility = "hidden";

    document.body.appendChild(iframe);

    iframe.src = pdfURL;

    iframe.onload = () => {
      iframe.contentWindow?.print();
    };
  });
}

export const downloadPdf = (
  docDefinition: TDocumentDefinitions,
  invoiceNo: string,
  invoiceDate: string
) => {
  pdfMake.createPdf(docDefinition).download(invoiceNo + " " + invoiceDate);
};

export const tableLayoutDesign: TableLayout = {
  hLineWidth: function (i, node) {
    return i === 0 || i === node?.table?.body?.length ? 1 : 0.5;
  },
  vLineWidth: function (i, node) {
    return i === 0 || i === node?.table?.widths?.length ? 1 : 0.5;
  },
  hLineColor: function (i, node) {
    return i === 0 || i === node?.table?.body?.length ? "black" : "gray";
  },
  vLineColor: function (i, node) {
    return i === 0 || i === node?.table?.widths?.length ? "black" : "gray";
  },
};

export async function generateBarcodeBase64(
  text: string,
  displayValue: boolean = false
) {
  const canvas = createCanvas(80, 50, "svg");
  JsBarcode(canvas, text, {
    format: "CODE128",
    displayValue: displayValue, //for showing the text below the barcode
  });
  const barcodeSvg = canvas.toDataURL("image/png");
  return barcodeSvg;
}

export const EInvoiceTableHeaderBorder: TableLayout = {
  hLineWidth: function (i, node) {
    // border for the first header row only
    if (i === 1) return 0.5; // border's widths is low then regular
    return 0; // no border for the other rows
  },
  vLineWidth: function (i, node) {
    return 0; // no vertical borders for all the table
  },
};

export async function getInWord(billValue: number): Promise<string | null> {
  const toWords = new ToWords();

  return toWords.convert(billValue, { currency: true });
}

export interface SalesPurchaseFullPortraitPdfProps {
  pdfData: any;
}

export function TrimTextWithLength(text: string, maxLength: number) {
  if (typeof text !== "string") {
    return "Error: Text input must be a string";
  }
  if (typeof maxLength !== "number" || maxLength < 0) {
    return "Error: Max length must be a non-negative number";
  }

  const charCount = text?.length || 0;

  if (charCount <= maxLength) {
    return text;
  }

  const trimmedText = text?.substring(0, maxLength - 3) + "";

  return trimmedText;
}
export function getCurrentUrl(): string {
  return window.location.origin;
}

export const configurePdfMakeFonts = () => {
  pdfMake.fonts = {
    NotoSans: {
      normal: `${getCurrentUrl()}/fonts/NotoSans-Regular.ttf`,
      bold: `${getCurrentUrl()}/fonts/NotoSans-Bold.ttf`,
      italics: `${getCurrentUrl()}/fonts/NotoSans-Italic.ttf`,
      bolditalics: `${getCurrentUrl()}/fonts/NotoSans-BoldItalic.ttf`,
    },
    Poppins: {
      normal: `${getCurrentUrl()}/fonts/Poppins-Regular.ttf`,
      bold: `${getCurrentUrl()}/fonts/Poppins-Bold.ttf`,
      italics: `${getCurrentUrl()}/fonts/Poppins-Italic.ttf`,
      bolditalics: `${getCurrentUrl()}/fonts/Poppins-BoldItalic.ttf`,
    },
  };
};

export const PdfAddress = ({
  address,
  city,
  pinCode,
  state,
}: {
  address: string;
  city: string;
  state: string;
  pinCode: any;
}) => {
  const filteredFields = [address, city, state].filter(
    (field) => field && field.trim() !== ""
  );
  return pinCode && pinCode !== "" && pinCode !== null
    ? `${filteredFields.join(", ")} - ${pinCode}`
    : filteredFields.join(", ");
};

export function extractTermsFromHTML(html: any) {
  var val = htmlToPdfmake(html ? html : "");
  function setZeroMargins(node: any) {
    if (Array.isArray(node)) {
      node?.forEach(setZeroMargins);
    } else if (node && typeof node === "object") {
      if (node.margin) node.margin = [0, 0, 0, 0];
      if (node._margin) node._margin = [0, 0, 0, 0];
      for (const key in node) {
        setZeroMargins(node[key]);
      }
    }
  }
  setZeroMargins(val);
  return val;
}

export function calculateLines(text: any, charsPerLine: number) {
  if (!text || typeof text !== "string" || !charsPerLine || charsPerLine <= 0) {
    return 0;
  }

  const words = text?.split(" ");
  let lines = 1;
  let currentLineLength = 0;

  for (let word of words) {
    const wordLength = word?.length;

    if (currentLineLength + wordLength > charsPerLine) {
      lines++;
      currentLineLength = wordLength;
    } else {
      currentLineLength += wordLength + (currentLineLength > 0 ? 1 : 0);
    }
  }

  return lines;
}
// --------------common components

export const InvoicePdfFooter = (totalCopies: number) => {
  return (currentPage: number, pageCount: number): Content => {
    const pagesPerCopy = Math.ceil(pageCount / totalCopies);
    // let currentCopyIndex = Math.floor((currentPage - 1) / pagesPerCopy);
    const pageInCopy = ((currentPage - 1) % pagesPerCopy) + 1;

    return {
      columns: [
        {
          text:
            pageInCopy < pagesPerCopy
              ? `${pageInCopy} of ${pagesPerCopy} Continue...`
              : `${pageInCopy} of ${pagesPerCopy}`,
          alignment: "left",
        },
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
          alignment: "right",
        },
      ],
      margin: [20, 0],
    };
  };
};

export const InvoicePdfDefaultStyle: Style = {
  font: "Poppins",
  fontSize: 14,
};

export const InvoicePdfCustomStyle: StyleDictionary = {
  bigger: {
    fontSize: 25,
  },
  smaller: {
    fontSize: 14,
  },
  itemTable: {
    fontSize: 16,
  },
  terms: {
    fontSize: 11,
  },
  tableMargin: {
    margin: [0, 0, 0, 0],
  },
};

export const InvoicePdfNewDefaultStyle: Style = {
  font: "Poppins",
  fontSize: 16,
};

export const InvoicePdfNewCustomStyle: StyleDictionary = {
  bigger: {
    fontSize: 27,
  },
  smaller: {
    fontSize: 16,
  },
  itemTable: {
    fontSize: 18,
  },
  terms: {
    fontSize: 13,
  },
  tableMargin: {
    margin: [0, 0, 0, 0],
  },
};

export const InvoicePdfInformation = ({
  title,
}: {
  title: any;
}): TDocumentInformation | undefined => {
  return {
    title: title,
    author: "CHAPTER.1",
    subject: "Subject",
    keywords: "Keywords",
    producer: "CHAPTER.1",
    creator: "CHAPTER.1",
  };
};

export const InvoiceTermsAndSign = async (
  isTerm: boolean,
  isSign: boolean,
  company: {
    sign: string | null;
  },
  pdfData: any
) => {
  let signTable: any = [];

  // terms and sign both and sign pic is available
  if (isTerm && isSign && company?.sign) {
    //ttt
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["54%", "23%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: "",
                rowSpan: 2,
                margin: [0, 180, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                rowSpan: 2,
                border: [true, false, true, true],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {},
              {
                image: pdfData?.company?.sign,
                width: 100,
                height: 100,
                alignment: "right",
                margin: [0, 40, 4, 0],
                border: [true, false, true, false],
              },
            ],
            [
              {},
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // terms and sign both and sign pic is not available
  else if (isTerm && isSign && !company?.sign) {
    //ttf
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["54%", "23%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: "",
                rowSpan: 2,
                margin: [0, 180, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                rowSpan: 2,
                border: [true, false, true, true],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {},
              {
                text: "",
                alignment: "right",
                margin: [0, 40, 4, 0],
                border: [true, false, true, false],
              },
            ],
            [
              {},
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // terms without sign and without sign pic
  else if (isTerm && !isSign && !company?.sign) {
    //tff
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["77%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: "",
                rowSpan: 2,
                margin: [0, 180, 0, 0],
                border: [true, true, true, false],
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                rowSpan: 2,
                border: [true, false, true, true],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {},
            ],
            [
              {},
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // terms without sign and with sign pic
  else if (isTerm && !isSign && company?.sign) {
    //tft
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["77%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: "",
                rowSpan: 2,
                margin: [0, 180, 0, 0],
                border: [true, true, true, false],
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                rowSpan: 2,
                border: [true, false, true, true],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {},
            ],
            [
              {},
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms sign  with sign pic
  else if (!isTerm && isSign && company?.sign) {
    //ftt
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["50%", "50%"],
          body: [
            [
              {
                text: "",
                rowSpan: 2,
                margin: [0, 180, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {},
              {
                image: pdfData?.company?.sign,
                width: 100,
                height: 100,
                alignment: "right",
                margin: [0, 40, 4, 0],
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms sign no sign pic
  else if (!isTerm && isSign && !company?.sign) {
    //ftf
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["50%", "50%"],
          body: [
            [
              {
                text: "",
                rowSpan: 2,
                margin: [0, 180, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {},
              {
                text: "",
                alignment: "right",
                margin: [0, 40, 4, 0],
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms no sign with sign pic
  else if (!isTerm && !isSign && company?.sign) {
    //fft
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["100%"],
          body: [
            [
              {
                text: "",
                rowSpan: 2,
                margin: [0, 180, 0, 0],
                border: [true, true, true, false],
              },
            ],
            [{}],
            [
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms no sign
  else if (!isTerm && !isSign && !company?.sign) {
    //fff
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["100%"],
          body: [
            [
              {
                text: "",
                rowSpan: 2,
                margin: [0, 180, 0, 0],
                border: [true, true, true, false],
              },
            ],
            [{}],
            [
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }

  return signTable;
};
export const HalfInvoiceTermsAndSign = async (
  isTerm: boolean,
  isSign: boolean,
  company: {
    sign: string | null;
  },
  pdfData: any
) => {
  let signTable: any = [];

  // terms and sign both and sign pic is available
  if (isTerm && isSign && company?.sign) {
    //ttt
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["54%", "23%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: "",
                rowSpan: 2,
                margin: [0, 120, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                rowSpan: 2,
                border: [true, false, true, true],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {},
              {
                image: pdfData?.company?.sign,
                width: 100,
                height: 100,
                alignment: "right",
                border: [true, false, true, false],
              },
            ],
            [
              {},
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // terms and sign both and sign pic is not available
  else if (isTerm && isSign && !company?.sign) {
    //ttf
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["54%", "23%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: "",
                rowSpan: 2,
                margin: [0, 120, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                rowSpan: 2,
                border: [true, false, true, true],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {},
              {
                text: "",
                alignment: "right",
                border: [true, false, true, false],
              },
            ],
            [
              {},
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // terms without sign and without sign pic
  else if (isTerm && !isSign && !company?.sign) {
    //tff
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["77%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: "",
                rowSpan: 2,
                margin: [0, 120, 0, 0],
                border: [true, true, true, false],
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                rowSpan: 2,
                border: [true, false, true, true],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {},
            ],
            [
              {},
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // terms without sign and with sign pic
  else if (isTerm && !isSign && company?.sign) {
    //tft
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["77%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: "",
                rowSpan: 2,
                margin: [0, 120, 0, 0],
                border: [true, true, true, false],
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                rowSpan: 2,
                border: [true, false, true, true],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {},
            ],
            [
              {},
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms sign  with sign pic
  else if (!isTerm && isSign && company?.sign) {
    //ftt
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["50%", "50%"],
          body: [
            [
              {
                text: "",
                rowSpan: 2,
                margin: [0, 120, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {},
              {
                image: pdfData?.company?.sign,
                width: 100,
                height: 100,
                alignment: "right",
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms sign no sign pic
  else if (!isTerm && isSign && !company?.sign) {
    //ftf
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["50%", "50%"],
          body: [
            [
              {
                text: "",
                rowSpan: 2,
                margin: [0, 120, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {},
              {
                text: "",
                alignment: "right",
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms no sign with sign pic
  else if (!isTerm && !isSign && company?.sign) {
    //fft
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["100%"],
          body: [
            [
              {
                text: "",
                rowSpan: 2,
                margin: [0, 120, 0, 0],
                border: [true, true, true, false],
              },
            ],
            [{}],
            [
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms no sign
  else if (!isTerm && !isSign && !company?.sign) {
    //fff
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["100%"],
          body: [
            [
              {
                text: "",
                rowSpan: 2,
                margin: [0, 120, 0, 0],
                border: [true, true, true, false],
              },
            ],
            [{}],
            [
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }

  return signTable;
};

export const EInvoicePdfTable = async ({
  eInvoiceData,
}: {
  eInvoiceData: any;
}) => {
  return [
    {
      style: "bigger",
      margin: [8, 0, 0, 0],
      table: {
        widths: ["7%", "82%", "11%"],
        body: [
          [
            {
              text: "E-Invoice",
              bold: true,
              colSpan: 2,
            },
            {},
            {
              qr: eInvoiceData?.signedQRCode || " ",
              rowSpan: 5,

              fit: 120,
              alignment: "center",
              padding: 2,
            },
          ],
          [
            {
              text: " ",
              style: "smaller",
              bold: true,
            },
            { text: " ", style: "smaller" },
            {},
          ],
          [
            {
              text: "IRN :",
              style: "smaller",
              bold: true,
            },
            { text: eInvoiceData?.irn, style: "smaller" },
            {},
          ],
          [
            {
              text: "Ack No. :",
              style: "smaller",
              bold: true,
            },
            { text: eInvoiceData?.ackNo, style: "smaller" },
            {},
          ],
          [
            {
              text: "Ack Date : ",
              style: "smaller",
              bold: true,
            },
            { text: eInvoiceData?.ackDt, style: "smaller" },
            {},
          ],
        ],
      },
      layout: "noBorders",
    },
  ];
};

export const NewHalfInvoiceTermsAndSign = async (
  isTerm: boolean,
  isSign: boolean,
  company: {
    sign: string | null;
  },
  pdfData: any
) => {
  let signTable: any = [];

  // terms and sign both and sign pic is available
  if (isTerm && isSign && company?.sign) {
    //ttt
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["54%", "23%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: "",
                rowSpan: 2,
                margin: [0, 120, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                // rowSpan: 2,
                border: [true, false, true, false],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {},
              {
                image: pdfData?.company?.sign,
                width: 100,
                height: 100,
                alignment: "right",
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "",
                border: [true, false, true, true],
              },
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // terms and sign both and sign pic is not available
  else if (isTerm && isSign && !company?.sign) {
    //ttf
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["54%", "23%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: "",
                rowSpan: 2,
                margin: [0, 120, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                // rowSpan: 2,
                border: [true, false, true, false],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {},
              {
                text: "",
                alignment: "right",
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "",
                border: [true, false, true, true],
              },
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // terms without sign and without sign pic
  else if (isTerm && !isSign && !company?.sign) {
    //tff
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["77%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                // rowSpan: 2,
                border: [true, false, true, false],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {
                text: "",
                alignment: "right",
                border: [true, false, true, false],
                margin: [0, 120, 0, 0],
              },
            ],
            [
              {
                text: "",
                border: [true, false, true, true],
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // terms without sign and with sign pic
  else if (isTerm && !isSign && company?.sign) {
    //tft
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["77%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                // rowSpan: 2,
                border: [true, false, true, false],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {
                image: pdfData?.company?.sign,
                width: 100,
                height: 100,
                alignment: "right",
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "",
                border: [true, false, true, true],
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms sign  with sign pic
  else if (!isTerm && isSign && company?.sign) {
    //ftt
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["50%", "50%"],
          body: [
            [
              {
                text: "",
                rowSpan: 2,
                margin: [0, 120, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {},
              {
                image: pdfData?.company?.sign,
                width: 100,
                height: 100,
                alignment: "right",
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms sign no sign pic
  else if (!isTerm && isSign && !company?.sign) {
    //ftf
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["50%", "50%"],
          body: [
            [
              {
                text: "",
                rowSpan: 2,
                margin: [0, 120, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {},
              {
                text: "",
                alignment: "right",
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms no sign with sign pic
  else if (!isTerm && !isSign && company?.sign) {
    //fft
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["100%"],
          body: [
            [
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {
                image: pdfData?.company?.sign,
                width: 100,
                height: 100,
                alignment: "right",
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms no sign
  else if (!isTerm && !isSign && !company?.sign) {
    //fff
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["100%"],
          body: [
            [
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {
                text: "",
                margin: [0, 120, 0, 0],
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }

  return signTable;
};

export const NewInvoiceTermsAndSign = async (
  isTerm: boolean,
  isSign: boolean,
  company: {
    sign: string | null;
  },
  pdfData: any
) => {
  let signTable: any = [];

  // terms and sign both and sign pic is available
  if (isTerm && isSign && company?.sign) {
    //ttt
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["54%", "23%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: "",
                rowSpan: 2,
                margin: [0, 180, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                // rowSpan: 2,
                border: [true, false, true, false],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {},
              {
                image: pdfData?.company?.sign,
                width: 100,
                height: 100,
                alignment: "right",
                margin: [0, 40, 4, 0],
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "",
                border: [true, false, true, true],
              },
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // terms and sign both and sign pic is not available
  else if (isTerm && isSign && !company?.sign) {
    //ttf
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["54%", "23%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: "",
                rowSpan: 2,
                margin: [0, 180, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                // rowSpan: 2,
                border: [true, false, true, false],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {},
              {
                text: "",
                alignment: "right",
                margin: [0, 40, 4, 0],
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "",
                border: [true, false, true, true],
              },
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // terms without sign and without sign pic
  else if (isTerm && !isSign && !company?.sign) {
    //tff
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["77%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                fontSize: 12,
                bold: true,
                border: [true, true, true, false],
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                // rowSpan: 2,
                border: [true, false, true, false],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {
                text: "",
                alignment: "right",
                border: [true, false, true, false],
                margin: [0, 180, 0, 0],
              },
            ],
            [
              {
                text: "",
                border: [true, false, true, true],
              },
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // terms without sign and with sign pic
  else if (isTerm && !isSign && company?.sign) {
    //tft
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["77%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                // rowSpan: 2,
                border: [true, false, true, false],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {
                image: pdfData?.company?.sign,
                width: 100,
                height: 100,
                alignment: "right",
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "",
                border: [true, false, true, true],
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms sign  with sign pic
  else if (!isTerm && isSign && company?.sign) {
    //ftt
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["50%", "50%"],
          body: [
            [
              {
                text: "",
                rowSpan: 2,
                margin: [0, 180, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {},
              {
                image: pdfData?.company?.sign,
                width: 100,
                height: 100,
                alignment: "right",
                margin: [0, 40, 4, 0],
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms sign no sign pic
  else if (!isTerm && isSign && !company?.sign) {
    //ftf
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["50%", "50%"],
          body: [
            [
              {
                text: "",
                rowSpan: 2,
                margin: [0, 180, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {},
              {
                text: "",
                alignment: "right",
                margin: [0, 40, 4, 0],
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms no sign with sign pic
  else if (!isTerm && !isSign && company?.sign) {
    //fft
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["100%"],
          body: [
            [
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {
                image: pdfData?.company?.sign,
                width: 100,
                height: 100,
                alignment: "right",
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms no sign
  else if (!isTerm && !isSign && !company?.sign) {
    //fff
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["100%"],
          body: [
            [
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                fontSize: 12,
                bold: true,
              },
            ],
            [
              {
                text: "",
                margin: [0, 180, 0, 0],
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
                fontSize: 12,
              },
            ],
          ],
        },
      },
    ];
  }

  return signTable;
};
export const NewPortraitInvoiceTermsAndSign = async (
  isTerm: boolean,
  isSign: boolean,
  company: {
    sign: string | null;
  },
  pdfData: any
) => {
  let signTable: any = [];

  // terms and sign both and sign pic is available
  if (isTerm && isSign && company?.sign) {
    //ttt
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["54%", "23%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: "",
                rowSpan: 2,
                margin: [0, 180, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 35)}`,
                alignment: "right",
                border: [true, true, true, false],
                bold: true,
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                // rowSpan: 2,
                border: [true, false, true, false],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {},
              {
                image: pdfData?.company?.sign,
                width: 100,
                height: 100,
                alignment: "right",
                margin: [0, 40, 4, 0],
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "",
                border: [true, false, true, true],
              },
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
              },
            ],
          ],
        },
      },
    ];
  }
  // terms and sign both and sign pic is not available
  else if (isTerm && isSign && !company?.sign) {
    //ttf
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["54%", "23%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: "",
                rowSpan: 2,
                margin: [0, 180, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 35)}`,
                alignment: "right",
                border: [true, true, true, false],
                bold: true,
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                // rowSpan: 2,
                border: [true, false, true, false],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {},
              {
                text: "",
                alignment: "right",
                margin: [0, 40, 4, 0],
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "",
                border: [true, false, true, true],
              },
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
              },
            ],
          ],
        },
      },
    ];
  }
  // terms without sign and without sign pic
  else if (isTerm && !isSign && !company?.sign) {
    //tff
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["77%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 35)}`,
                alignment: "right",
                bold: true,
                border: [true, true, true, false],
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                // rowSpan: 2,
                border: [true, false, true, false],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {
                text: "",
                alignment: "right",
                border: [true, false, true, false],
                margin: [0, 180, 0, 0],
              },
            ],
            [
              {
                text: "",
                border: [true, false, true, true],
              },
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
              },
            ],
          ],
        },
      },
    ];
  }
  // terms without sign and with sign pic
  else if (isTerm && !isSign && company?.sign) {
    //tft
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["77%", "23%"],
          body: [
            [
              {
                text: "Terms & Conditions",
                style: "itemTable",
                bold: true,
                border: [true, true, true, false],
                margin: [4, 0, 4, 0],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 35)}`,
                alignment: "right",
                border: [true, true, true, false],
                bold: true,
              },
            ],
            [
              {
                type: "none",
                ul: extractTermsFromHTML(pdfData?.terms) || [],
                // rowSpan: 2,
                border: [true, false, true, false],
                style: "terms",
                margin: [4, 0, 4, 0],
              },
              {
                image: pdfData?.company?.sign,
                width: 100,
                height: 100,
                alignment: "right",
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "",
                border: [true, false, true, true],
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms sign  with sign pic
  else if (!isTerm && isSign && company?.sign) {
    //ftt
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["50%", "50%"],
          body: [
            [
              {
                text: "",
                rowSpan: 2,
                margin: [0, 180, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                bold: true,
              },
            ],
            [
              {},
              {
                image: pdfData?.company?.sign,
                width: 100,
                height: 100,
                alignment: "right",
                margin: [0, 40, 4, 0],
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms sign no sign pic
  else if (!isTerm && isSign && !company?.sign) {
    //ftf
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["50%", "50%"],
          body: [
            [
              {
                text: "",
                rowSpan: 2,
                margin: [0, 180, 0, 0],
                border: [true, true, true, false],
              },
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 70)}`,
                alignment: "right",
                border: [true, true, true, false],
                bold: true,
              },
            ],
            [
              {},
              {
                text: "",
                alignment: "right",
                margin: [0, 40, 4, 0],
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "Customer's Seal & Signature",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
              },
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms no sign with sign pic
  else if (!isTerm && !isSign && company?.sign) {
    //fft
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["100%"],
          body: [
            [
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 100)}`,
                alignment: "right",
                border: [true, true, true, false],
                bold: true,
              },
            ],
            [
              {
                image: pdfData?.company?.sign,
                width: 100,
                height: 100,
                alignment: "right",
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
              },
            ],
          ],
        },
      },
    ];
  }
  // not terms no sign
  else if (!isTerm && !isSign && !company?.sign) {
    //fff
    signTable = [
      {
        style: "itemTable",
        unbreakable: true,
        table: {
          widths: ["100%"],
          body: [
            [
              {
                text: `For, ${TrimTextWithLength(pdfData?.company?.name, 100)}`,
                alignment: "right",
                border: [true, true, true, false],
                bold: true,
              },
            ],
            [
              {
                text: "",
                margin: [0, 180, 0, 0],
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: "Authorized Signatory",
                alignment: "right",
                border: [true, false, true, true],
                margin: [4, 0, 4, 0],
              },
            ],
          ],
        },
      },
    ];
  }

  return signTable;
};
