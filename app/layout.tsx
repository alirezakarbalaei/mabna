import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import ProvidersConfig from "@/providers/ProvidersConfig";
import { PwaHead } from "@/components/PwaHead";

const IranYekanX = localFont({
  variable: "--font-iranyekanX",
  src: [
    {
      path: "../app/assets/font/fonts/Woff2/IRANYekanXFaNum-Thin.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../app/assets/font/fonts/Woff2/IRANYekanXFaNum-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../app/assets/font/fonts/Woff2/IRANYekanXFaNum-Medium.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../app/assets/font/fonts/Woff2/IRANYekanXFaNum-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../app/assets/font/fonts/Woff2/IRANYekanXFaNum-Medium.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../app/assets/font/fonts/Woff2/IRANYekanXFaNum-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../app/assets/font/fonts/Woff2/IRANYekanXFaNum-Bold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../app/assets/font/fonts/Woff2/IRANYekanXFaNum-Bold.woff2",
      weight: "900",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  title: "Mabna Test",
  description: "a seperate clone of rahro",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${IranYekanX.className} h-full antialiased`}
    >
      <head>
        <PwaHead />
      </head>
      <body className="min-h-full flex flex-col">
        <ProvidersConfig>{children}</ProvidersConfig>
      </body>
    </html>
  );
}
