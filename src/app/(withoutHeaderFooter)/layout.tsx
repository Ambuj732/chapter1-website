import { Outfit } from "next/font/google";
import "../globals.css";
import "../loader.css";

const outfit = Outfit({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={outfit.className}>
      <body className="scrollbar-hide">
        <div className="w-full p-2">{children}</div>
      </body>
    </html>
  );
}