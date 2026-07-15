import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
// Tabler icon webfont (`ti ti-*` glyphs, used pervasively). Self-hosted from the
// npm package rather than a CDN so icons still render on restricted/offline networks
// where cdn.jsdelivr.net is blocked or throttled — the font ships from our own origin.
import "@tabler/icons-webfont/dist/tabler-icons.min.css";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "LULUKU — Solusi Digital Pengangkutan & Ekonomi Sirkular Sampah",
  description:
    "Peta TPS & bank sampah, jadwal pengangkutan, setor sampah ber-AI, Luku Coin, dan karbon tracking — solusi digital pengelolaan sampah wilayahmu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body>{children}</body>
    </html>
  );
}
