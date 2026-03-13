import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Indagacore — Etsy Analytics, Reimagined",
  description:
    "Indagacore transforms your raw Etsy data into a precise, structured intelligence layer — revealing exactly which decisions move your business forward.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}