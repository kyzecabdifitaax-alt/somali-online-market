import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Somali Online Market",
  description: "Suuq online ah oo ganacsatada Soomaaliyeed loogu talagalay",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="so">
      <body>{children}</body>
    </html>
  );
}
