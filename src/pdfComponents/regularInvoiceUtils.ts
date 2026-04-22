import { Style, StyleDictionary } from "pdfmake/interfaces";
import { extractTermsFromHTML, TrimTextWithLength } from "./invoiceUtils";


export const RegularInvoicePdfDefaultStyle: Style = {
    font: "Poppins",
    fontSize: 7,
};

export const RegularInvoicePdfCustomStyle: StyleDictionary = {
    tableHeader: {
        alignment: "center",
    },
    companyName: {
        fontSize: 9,
    },
    // bigger: {
    //     fontSize: 15,
    // },
    // smaller: {
    //     fontSize: 8,
    // },
    // itemTable: {
    //     fontSize: 9,
    // },
    terms: {
        fontSize: 5,
    },
    tableMargin: {
        margin: [0, 0, 0, 0],
    },
};

export const RegularInvoiceTermsSignAndBank = async (
    isTerm: boolean,
    isSign: boolean,
    company: {
        sign: string | null;
    },
    pdfData: any
) => {
    let signTable: any = [];

    // bank details and terms and sign both
    // terms and sign both and sign pic is available
    if (isTerm && isSign && company?.sign) {
        signTable = [
            {
                style: "itemTable",
                unbreakable: true,
                table: {
                    widths: ["10%", "20%", "45%", "25%"],
                    body: [
                        [
                            { text: "Bank Details", colSpan: 2 },
                            {},
                            { text: "Terms And Conditions" },
                            {
                                image: pdfData?.company?.sign,
                                height: 50,
                                width: 50,
                                alignment: "center",
                                rowSpan: 4,
                                border: [true, true, true, false]
                            }
                        ],
                        [
                            { text: "Name:" },
                            {
                                text: pdfData?.bankAccHolderName
                                    ? pdfData?.bankAccHolderName
                                    : "-",
                                bold: true,
                            },
                            {
                                type: "none",
                                style: "terms",
                                ul: extractTermsFromHTML(pdfData?.terms) || [], rowSpan: 4
                            },
                            {

                            }
                        ],
                        [
                            { text: "IFSC Code:" },
                            {
                                text: pdfData?.bankIfsc ? pdfData?.bankIfsc : "-",
                                bold: true,
                            },
                            { text: "Terms And Conditions" },
                            {

                            }
                        ],
                        [
                            { text: "Account No:" },
                            {
                                text: pdfData?.bankAccNo ? pdfData?.bankAccNo : "-",
                                bold: true,
                            },
                            { text: "Terms And Conditions" },
                            {
                            }
                        ],
                        [
                            { text: "Bank:" },
                            {
                                text: pdfData?.bankName ? pdfData?.bankName : "-",
                                bold: true,
                            },
                            { text: "Terms And Conditions" },
                            {
                                fontSize: 6,
                                text: `Authorised Signatory For \n${TrimTextWithLength(pdfData?.company?.name, 35)}`,
                                alignment: "center",
                                border: [true, false, true, true],
                                bold: true,
                            }
                        ],
                    ]
                }
            }
        ]
    }
    // terms and sign both and sign pic is not available || terms without sign and without sign pic || terms without sign and with sign pic
    else if ((isTerm && isSign && !company?.sign)) {
        signTable = [
            {
                style: "itemTable",
                unbreakable: true,
                table: {
                    widths: ["10%", "20%", "45%", "25%"],
                    body: [
                        [
                            { text: "Bank Details", colSpan: 2 },
                            {},
                            { text: "Terms And Conditions" },
                            {
                                text: "",
                                alignment: "center",
                                rowSpan: 4,
                                border: [true, true, true, false]
                            }
                        ],
                        [
                            { text: "Name:" },
                            {
                                text: pdfData?.bankAccHolderName
                                    ? pdfData?.bankAccHolderName
                                    : "-",
                                bold: true,
                            },
                            {
                                style: "terms",
                                type: "none",
                                ul: extractTermsFromHTML(pdfData?.terms) || [], rowSpan: 4
                            },
                            {

                            }
                        ],
                        [
                            { text: "IFSC Code:" },
                            {
                                text: pdfData?.bankIfsc ? pdfData?.bankIfsc : "-",
                                bold: true,
                            },
                            { text: "Terms And Conditions" },
                            {

                            }
                        ],
                        [
                            { text: "Account No:" },
                            {
                                text: pdfData?.bankAccNo ? pdfData?.bankAccNo : "-",
                                bold: true,
                            },
                            { text: "Terms And Conditions" },
                            {
                            }
                        ],
                        [
                            { text: "Bank:" },
                            {
                                text: pdfData?.bankName ? pdfData?.bankName : "-",
                                bold: true,
                            },
                            { text: "Terms And Conditions" },
                            {
                                fontSize: 6,
                                text: `Authorised Signatory For \n${TrimTextWithLength(pdfData?.company?.name, 35)}`,
                                alignment: "center",
                                border: [true, false, true, true],
                                bold: true,
                            }
                        ],
                    ]
                }
            }
        ]
    }
    // terms without sign and without sign pic
    else if ((isTerm && !isSign && !company?.sign) || (isTerm && !isSign && company?.sign)) {
        signTable = [{
            style: "itemTable",
            unbreakable: true,
            table: {
                widths: ["15%", "30%", "55%"],
                body: [
                    [
                        { text: "Bank Details", colSpan: 2 },
                        {},
                        { text: "Terms And Conditions" },
                    ],
                    [
                        { text: "Name:" },
                        {
                            text: pdfData?.bankAccHolderName
                                ? pdfData?.bankAccHolderName
                                : "-",
                            bold: true,
                        },
                        {
                            style: "terms",
                            type: "none",
                            ul: extractTermsFromHTML(pdfData?.terms) || [], rowSpan: 4
                        },
                    ],
                    [
                        { text: "IFSC Code:" },
                        {
                            text: pdfData?.bankIfsc ? pdfData?.bankIfsc : "-",
                            bold: true,
                        },
                        { text: "Terms And Conditions" },

                    ],
                    [
                        { text: "Account No:" },
                        {
                            text: pdfData?.bankAccNo ? pdfData?.bankAccNo : "-",
                            bold: true,
                        },
                        { text: "Terms And Conditions" },

                    ],
                    [
                        { text: "Bank:" },
                        {
                            text: pdfData?.bankName ? pdfData?.bankName : "-",
                            bold: true,
                        },
                        { text: "Terms And Conditions" },

                    ],
                ]
            }
        }]
    }
    // // terms without sign and with sign pic
    //   else if(isTerm&&!isSign&&company?.sign){
    //     signTable= []
    //   }
    // not terms sign  with sign pic
    else if ((!isTerm && isSign && company?.sign)) {
        signTable = [
            {
                style: "itemTable",
                unbreakable: true,
                table: {
                    widths: ["15%", "60%", "25%"],
                    body: [
                        [
                            { text: "Bank Details", colSpan: 2 },
                            {},
                            {
                                image: pdfData?.company?.sign,
                                height: 50,
                                width: 50,
                                alignment: "center",
                                rowSpan: 4,
                                border: [true, true, true, false]
                            }
                        ],
                        [
                            { text: "Name:" },
                            {
                                text: pdfData?.bankAccHolderName
                                    ? pdfData?.bankAccHolderName
                                    : "-",
                                bold: true,
                            },
                            {

                            }
                        ],
                        [
                            { text: "IFSC Code:" },
                            {
                                text: pdfData?.bankIfsc ? pdfData?.bankIfsc : "-",
                                bold: true,
                            },
                            {

                            }
                        ],
                        [
                            { text: "Account No:" },
                            {
                                text: pdfData?.bankAccNo ? pdfData?.bankAccNo : "-",
                                bold: true,
                            },
                            {
                            }
                        ],
                        [
                            { text: "Bank:" },
                            {
                                text: pdfData?.bankName ? pdfData?.bankName : "-",
                                bold: true,
                            },
                            {
                                fontSize: 6,
                                text: `Authorised Signatory For \n${TrimTextWithLength(pdfData?.company?.name, 35)}`,
                                alignment: "center",
                                border: [true, false, true, true],
                                bold: true,
                            }
                        ],
                    ]
                }
            }
        ]
    }
    // not terms sign no sign pic
    else if ((!isTerm && isSign && !company?.sign)) {
        signTable = [
            {
                style: "itemTable",
                unbreakable: true,
                table: {
                    widths: ["15%", "60%", "25%"],
                    body: [
                        [
                            { text: "Bank Details", colSpan: 2 },
                            {},
                            {
                                text: "",
                                alignment: "center",
                                rowSpan: 4,
                                border: [true, true, true, false]
                            }
                        ],
                        [
                            { text: "Name:" },
                            {
                                text: pdfData?.bankAccHolderName
                                    ? pdfData?.bankAccHolderName
                                    : "-",
                                bold: true,
                            },
                            {

                            }
                        ],
                        [
                            { text: "IFSC Code:" },
                            {
                                text: pdfData?.bankIfsc ? pdfData?.bankIfsc : "-",
                                bold: true,
                            },
                            {

                            }
                        ],
                        [
                            { text: "Account No:" },
                            {
                                text: pdfData?.bankAccNo ? pdfData?.bankAccNo : "-",
                                bold: true,
                            },
                            {
                            }
                        ],
                        [
                            { text: "Bank:" },
                            {
                                text: pdfData?.bankName ? pdfData?.bankName : "-",
                                bold: true,
                            },
                            {
                                fontSize: 6,
                                text: `Authorised Signatory For \n${TrimTextWithLength(pdfData?.company?.name, 35)}`,
                                alignment: "center",
                                border: [true, false, true, true],
                                bold: true,
                            }
                        ],
                    ]
                }
            }
        ]
    }
    // not terms no sign with sign pic
    else if ((!isTerm && !isSign && company?.sign) || (!isTerm && !isSign && !company?.sign)) {
        signTable = [{
            style: "itemTable",
            unbreakable: true,
            table: {
                widths: ["20%", "80%"],
                body: [
                    [
                        { text: "Bank Details", colSpan: 2 },
                        {},
                    ],
                    [
                        { text: "Name:" },
                        {
                            text: pdfData?.bankAccHolderName
                                ? pdfData?.bankAccHolderName
                                : "-",
                            bold: true,
                        },
                    ],
                    [
                        { text: "IFSC Code:" },
                        {
                            text: pdfData?.bankIfsc ? pdfData?.bankIfsc : "-",
                            bold: true,
                        },
                    ],
                    [
                        { text: "Account No:" },
                        {
                            text: pdfData?.bankAccNo ? pdfData?.bankAccNo : "-",
                            bold: true,
                        },
                    ],
                    [
                        { text: "Bank:" },
                        {
                            text: pdfData?.bankName ? pdfData?.bankName : "-",
                            bold: true,
                        },
                    ],
                ]
            }
        }]
    }
    // // not terms no sign
    //   else if(!isTerm&&!isSign&&!company?.sign){
    //     signTable= []
    //   }

    return signTable;
};

export const RegularInvoiceEmptyLines = async ({
    pdfLines,
    totalLines,
    isAcc,
}: {
    pdfLines: any;
    totalLines: any;
    isAcc: boolean;
}) => {
    let tempEmptyItemArray: any = [];
    if (isAcc) {
        for (let i = 0; i < totalLines - pdfLines; i++) {
            tempEmptyItemArray.push([
                { text: " ", border: [true, false, true, false], alignment: "center", bold: true, },
                {
                    text: ` `,
                    border: [true, false, true, false], alignment: "right", bold: true,
                },
                { text: " ", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: " ", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                    text: ` `,
                    alignment: "right", border: [true, false, true, false],
                    bold: true,
                },
            ]);
        }
    } else if (!isAcc) {
        for (let i = 0; i < totalLines - pdfLines; i++) {
            tempEmptyItemArray.push([
                {
                    text: " ",
                    border: [true, false, true, false],
                    alignment: "center",
                    bold: true,
                },
                {
                    text: ` `,
                    border: [true, false, true, false],
                    alignment: "right",
                    bold: true,
                },
                { text: " ", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: " ", border: [true, false, true, false], alignment: "right", bold: true, },
                { text: " ", border: [true, false, true, false], alignment: "center", bold: true, },
                { text: " ", border: [true, false, true, false], alignment: "right", bold: true, },
                {
                    text: ` `,
                    border: [true, false, true, false],
                    alignment: "right",
                    bold: true,
                },
            ]);
        }
    }
    return tempEmptyItemArray;
};