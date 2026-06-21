import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import SmoothScroll from "@/components/SmoothScroll";

const satoshi = localFont({
  src: [
    {
      path: "../../public/fonts/Satoshi-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Satoshi-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Satoshi-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/Satoshi-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MARROW — Seni Menata Penampilan Pria",
  description:
    "Barbershop premium di Pontianak. Potongan presisi, gaya yang tak lekang waktu. Tempat grooming bertemu dengan seni.",
  keywords: [
    "MARROW",
    "barbershop Pontianak",
    "grooming pria",
    "potong rambut premium",
    "barber Pontianak",
    "grooming modern",
  ],
  openGraph: {
    title: "MARROW — Seni Menata Penampilan Pria",
    description:
      "Barbershop premium di Pontianak. Potongan presisi, gaya yang tak lekang waktu.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${satoshi.variable} font-sans antialiased`}>
        <SmoothScroll>{children}</SmoothScroll>
        <Toaster />
      </body>
    </html>
  );
}