import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tribhuwan Sori | MERN Stack Developer",
  description:
    "Portfolio of Tribhuwan Sori — a MERN Stack Developer specializing in React, Next.js, Node.js, and MongoDB. Building exceptional digital experiences.",
  keywords: [
    "MERN Stack Developer",
    "React Developer",
    "Next.js",
    "Node.js",
    "Full Stack Developer",
    "Portfolio",
    "Tribhuwan Sori",
  ],
  authors: [{ name: "Tribhuwan Sori" }],
  openGraph: {
    title: "Tribhuwan Sori | MERN Stack Developer",
    description:
      "Portfolio of Tribhuwan Sori — Building exceptional digital experiences with modern web technologies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark`} suppressHydrationWarning>
      <body 
        className="min-h-screen bg-background text-foreground antialiased"
        cz-shortcut-listen="true"
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
