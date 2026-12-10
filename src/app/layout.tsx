import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "asatimur.id — Bertumbuh Bersama, Membangun Timur",
  description:
    "Ruang kolaborasi dan pengembangan sumber daya manusia Indonesia Timur melalui talenta, pembelajaran, dan mentoring.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
