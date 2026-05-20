import type { Metadata } from "next";
import StoreProvider from "@/store/StoreProvider";
import { Geist, Geist_Mono } from "next/font/google";
import "../styles/all.scss";
import BootstrapClient from "./BootstrapClient";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import CartSync from "@/store/CartSync";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
// 這是 Next.js 管理 SEO 和 RWD 的地方
export const metadata: Metadata = {
  title: "毛適家",
  description: "為毛孩的舒適生活鋪路",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-TW"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-sd-1">
        <BootstrapClient />
        <StoreProvider>
          <CartSync />
          <Navbar />
          {children}
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
