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

export const viewport = {
  themeColor: "#050505",
};

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"), // Set this to your actual production domain later (e.g., https://karunyasarma.com)
  title: "Karunya Sarma | Aspiring Data Analyst, Software Developer & Founder",
  description: "Portfolio of Karunya Sarma, founder of EnclaveEdge, showcasing software projects, AI products, data analytics work, and technology ventures.",
  authors: [{ name: "Karunya Sarma" }],
  openGraph: {
    title: "Karunya Sarma | Aspiring Data Analyst, Software Developer & Founder",
    description: "Portfolio of Karunya Sarma, founder of EnclaveEdge, showcasing software projects, AI products, data analytics work, and technology ventures.",
    url: "https://karunyasarma.com", // Placeholder
    siteName: "Karunya Sarma Portfolio",
    images: [
      {
        url: "/og-image.jpg", // The user can drop a preview image named og-image.jpg in the public folder
        width: 1200,
        height: 630,
        alt: "Karunya Sarma Portfolio Overview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Karunya Sarma | Portfolio",
    description: "Founder of EnclaveEdge, showcasing software projects, AI products, data analytics work, and technology ventures.",
    images: ["/og-image.jpg"],
  },
};

import Navigation from "@/components/Navigation";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navigation />
        {children}
      </body>
    </html>
  );
}
