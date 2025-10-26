import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Advertisement from "./components/Advertisement";
import SidebarAd from "./components/SidebarAd";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "سایت فیلم و سریال - دانلود رایگان",
  description: "دانلود رایگان فیلم و سریال با کیفیت عالی و لینک های مستقیم",
  keywords: "فیلم, سریال, دانلود, کیفیت عالی, فارسی",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        
        {/* Top Banner Advertisement */}
        <Advertisement position="top-banner" size="۷۲۸ × ۹۰" />

        {/* Main Content */}
        <main className="min-h-screen bg-gray-50">
          {children}
        </main>

        {/* Sidebar Advertisement */}
        <SidebarAd />

        {/* Bottom Banner Advertisement */}
        <Advertisement position="bottom-banner" size="۷۲۸ × ۹۰" />

        <Footer />
      </body>
    </html>
  );
}