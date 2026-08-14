import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nova Forge",
  description: "make me a caht-app using nextjs",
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
