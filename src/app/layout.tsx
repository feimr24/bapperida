import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import { Header, Footer } from "@/components/Chrome";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font" });

export const metadata = {
  title: "Bapperida Kota Palembang",
  description: "Badan Perencanaan Pembangunan, Riset dan Inovasi Daerah Kota Palembang",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={inter.variable} data-scroll-behavior="smooth">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
