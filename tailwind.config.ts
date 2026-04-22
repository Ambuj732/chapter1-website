import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brd: "#105f62",
        background: "#e5fff0",
        green: "#43916f",
        greenBlue: "#105f62",
        darkText: "#072b2c",
        darkText1: "rgba(7, 43, 44, 0.3)",
        hoverHighlight: "#c4edd7",
        Border: "#c4edd7",
        blueText: "#43916f",
        lightGreen: "#92ffca",
        placeholder: "#5c5c5b",
        yellow: "#fbbd56",
        red: "#e55642",
        greencolor: "#158084",
        place: "#072b2c4d",
        grey: "#072b2c",
        darkGrey: "#383838",
        textLight: "rgba(7, 43, 44, 0.3)",
        error: "#e55642",
        humberActive: "#c4edd7",
        tableH: "#bedacf",
        tableHover: "#ecf4f1",
        company: "#1DAAAF",
        note: "#750E21",
        borderbottom: "rgba(196, 237, 215, 0.4)",
        lightBlue:"#0073B7"
      },
      fontSize: {
        font9: "9px",
        font10: "10px",
        font11: "11px",
        font12: "12px",
        font13: "13px",
        font14: "14px",
        font15: "15px",
        font16: "16px",
        font18: "18px",
        font19: "19px",
        font20: "20px",
        font22: "22px",
        font25: "25px",
        font30: "30px",
        font40: "40px",
      },
      keyframes: {
        slideInOut: {
          "0%": { transform: "translateX(-100%)", opacity: "0" },
          "20%": { transform: "translateX(0)", opacity: "1" },
          "80%": { transform: "translateX(0)", opacity: "1" },
          "100%": { transform: "translateX(100%)", opacity: "0" },
        },
      },
      animation: {
        slideInOut: "slideInOut 5s ease-in-out",
      },
      boxShadow: {
        login:
          "0px 4px 4px 0px rgba(22, 34, 51, 0.05), 0px 4px 24px 0px rgba(22, 34, 51, 0.05), 0px 24px 24px 0px rgba(22, 34, 51, 0.05), 0px 32px 32px 0px rgba(22, 34, 51, 0.05), 0px 120px 120px 0px rgba(22, 34, 51, 0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
