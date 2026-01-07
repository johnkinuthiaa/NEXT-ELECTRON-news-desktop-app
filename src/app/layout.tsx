import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/header";
import BackToTop from "@/components/layout/back-to-top";
import React from "react";
import {Toaster} from "sonner";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Yagami News",
  description: "A news desktop application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} mb-4 antialiased `}
      >
          <div className={"flex flex-col w-[80dvw] items-center justify-center mx-auto"}>
              <Header/>
              {children}
          </div>
          <BackToTop/>
          <Toaster/>
      </body>
    </html>
  );
}
