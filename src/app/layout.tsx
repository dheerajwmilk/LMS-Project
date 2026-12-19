import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Instrument_Sans, Newsreader } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", style: ["normal"] });

export const metadata: Metadata = {
  title: "Learnly",
  description:
    "Self-paced courses in development, design and data, built around small projects.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`dark ${sans.variable} ${serif.variable}`}>
      <body>
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster position="bottom-right" closeButton theme="dark" />
      </body>
    </html>
  );
}
