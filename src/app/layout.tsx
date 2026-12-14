import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tabula",
  description: "A collaborative study and assignment tracker.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
