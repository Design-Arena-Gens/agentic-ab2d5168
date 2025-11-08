import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reel Crater Agent",
  description:
    "AI-powered strategist that helps you script and plan viral short-form video content.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100 antialiased">{children}</body>
    </html>
  );
}
