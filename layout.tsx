import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Somali Online Market",
  description: "Suuq online ah oo isku xira ganacsatada iyo macaamiisha Soomaaliyeed."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="so"><body>{children}</body></html>;
}