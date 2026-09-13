import type { Metadata } from "next";
import localFont from "next/font/local";

import StoreProvider from "@/store/StoreProvider";
import { Geist, Geist_Mono } from "next/font/google";
import "../styles/all.scss";
import BootstrapClient from "./BootstrapClient";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FavListBtn from "@/components/layout/Favorite/FavListBtn";

import CartSync from "@/components/providers/CartSync";
import FavListSync from "@/components/providers/FavListSync";

// - 套用本地端字體檔

const mainFont = localFont({
  src: [
    {
      path: "../../public/font/GenSenRounded2TW-R.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/font/GenSenRounded2TW-B.otf",
      weight: "700",
      style: "bold",
    },
  ],
  variable: "--font-custom",
});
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
  title: {
    default: "毛適家",
    template: "%s｜毛適家",
  },
  description:
    "歐洲知名品牌 MEMEHA LAB 臺灣唯一授權。為毛孩的舒適生活鋪路，專賣各式寵物用品：貓狗飼料、寵物食品、寵物玩具、寵物衣物",
  keywords: [
    "寵物",
    "毛孩",
    "貓",
    "狗",
    "寵物用品",
    "飼料",
    "寵物玩具",
    "貓跳台",
    "貓條",
    "肉泥",
    "狗骨頭",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "毛適家－最為毛寵著想的寵物平台",
    description: "專門售賣寵物用品的電商平台",
    siteName: "毛適家",
    locale: "zh-TW",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW" className={`${mainFont.variable} ${geistMono.variable}`}>
      <body className="bg-sd-1">
        <BootstrapClient />
        <StoreProvider>
          <CartSync />
          <FavListSync />
          <FavListBtn />
          <Navbar />

          {children}
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
