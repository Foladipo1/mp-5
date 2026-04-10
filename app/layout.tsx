import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MP-5 URL Shortener",
  description: "Shorten your URLs",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
      <html lang="en">
      <body>
      {children}
      </body>
      </html>
  );
}