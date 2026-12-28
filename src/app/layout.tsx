import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "G. Uymatiao Jr. Construction",
  description:
    "Building dreams and crafting legacies since 1982. Discover construction management, equipment rentals, materials, and consultation from G. Uymatiao Jr. Construction.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
