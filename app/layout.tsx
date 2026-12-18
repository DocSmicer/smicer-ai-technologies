import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SMICER AI & TECHNOLOGIES | Education, AI & Software Development",
  description:
    "SMICER AI & TECHNOLOGIES empowers minds through education, artificial intelligence, data science, software development and innovative digital solutions.",
  keywords: [
    "SMICER AI & TECHNOLOGIES",
    "Data Science",
    "Artificial Intelligence",
    "Software Development",
    "Web Development",
    "Education",
    "Technology",
    "Zimbabwe",
  ],
  authors: [{ name: "SMICER" }],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
