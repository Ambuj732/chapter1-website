import pdfMake from "pdfmake/build/pdfmake";
import { Content } from "pdfmake/interfaces";

function getCurrentUrl(): string {
  return window.location.origin;
}

export const configurePdfMakeFontsNotoSans = () => {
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
const textData =
  "Deserunt consectetur in in voluptate cillum sit commodo amet est qui sit adipisicing et. Anim aliqua do do sunt in est. Dolore pariatur reprehenderit nostrud pariatur qui sunt commodo laborum deserunt excepteur nostrud do nostrud et. Exercitation commodo et culpa ea elit incididunt. Deserunt consectetur in in voluptate cillum sit commodo amet est qui sit adipisicing et. Anim aliqua do do sunt in est. Dolore pariatur reprehenderit nostrud pariatur qui sunt commodo laborum deserunt excepteur nostrud do nostrud et. Exercitation commodo et culpa ea elit incididunt. Deserunt consectetur in in voluptate cillum sit commodo amet est qui sit adipisicing et. Anim aliqua do do sunt in est. Dolore pariatur reprehenderit nostrud pariatur qui sunt commodo laborum deserunt excepteur nostrud do nostrud et. Exercitation commodo et culpa ea elit incididunt.";

export const commonInvoicePdf = () => {
  const pdfTitleWithoutCheckBoxes: Content = {
    table: {
      widths: ["100%"],
      body: [[{ text: "Tax Invoice" }]],
    },
  };
  const pageSize = {
    pageSize: {
      width: 1296,
      height: 1800,
    },
  };
};

function TrimTextWithLength(text: string, maxLength: number): string {
  if (typeof text !== "string") {
    return "Error: Text input must be a string";
  }
  if (typeof maxLength !== "number" || maxLength < 0) {
    return "Error: Max length must be a non-negative number";
  }

  const charCount = text.length;

  if (charCount <= maxLength) {
    return text;
  }

  const trimmedText = text.substring(0, maxLength - 3) + "...";

  return trimmedText;
}
