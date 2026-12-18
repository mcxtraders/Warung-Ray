import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Warung-Ray — Digital Game Store",
  description: "Top up game dan produk digital dengan Raycoin."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
