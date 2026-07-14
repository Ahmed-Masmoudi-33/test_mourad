import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Auth Demo",
  description: "SCRUM-3 authentication flow demo",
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
