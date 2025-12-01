import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DreamStrings - Surreal Music Learning",
  description:
    "A web-based surreal music-learning world where instruments, emotions, and progression mutate in real time",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
