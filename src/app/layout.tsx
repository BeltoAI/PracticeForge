import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PracticeForge",
  description: "Generate rigorous practice problems with hints, solutions, and real web resources.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
