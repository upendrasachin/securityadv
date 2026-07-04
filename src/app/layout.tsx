import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meridian Security Partners — Embedded Security Advisory for Growth-Stage Startups",
  description:
    "A boutique security advisory consultancy. We assess, design, plan, and implement security programs for a small number of growth-stage startups — and stay with them for the journey.",
  metadataBase: new URL("https://meridiansecurity.example"),
  openGraph: {
    title: "Meridian Security Partners",
    description:
      "Embedded security advisory for growth-stage startups. Not a one-off audit — a long-term partner.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
