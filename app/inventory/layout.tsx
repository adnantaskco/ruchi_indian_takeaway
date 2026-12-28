import type { Metadata } from "next";
import { Nunito_Sans, REM, Righteous, Work_Sans } from "next/font/google";
import type { ReactNode } from "react";

const rem = REM({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-rem",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-work-sans",
  display: "swap",
});

const righteous = Righteous({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-righteous",
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-nunito-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TallyDesk Inventory — All-in-One Inventory, POS & Sales",
  description:
    "From small retail shops to multi-branch enterprise, manage everything from stock to sales, POS, CRM, offline and online orders.",
};

export default function InventoryLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${rem.variable} ${workSans.variable} ${righteous.variable} ${nunitoSans.variable} min-h-screen bg-white text-[#020000] [font-family:var(--font-rem),sans-serif] overflow-x-hidden`}
    >
      {children}
    </div>
  );
}
