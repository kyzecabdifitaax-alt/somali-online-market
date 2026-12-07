import "./globals.css";

export const metadata = {
  title: "Somali Online Market",
  description: "Suuqa ganacsatada Soomaaliyeed",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="so">
      <body>{children}</body>
    </html>
  );
}
