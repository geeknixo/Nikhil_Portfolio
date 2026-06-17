import type React from "react"
import type { Metadata } from "next"
import { Syne, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const syne = Syne({ subsets: ["latin"], variable: "--font-syne" })
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: "Nikhil Sharma | Full Stack Web Developer & Software Engineer",
  description: "Portfolio of Nikhil Sharma, a Full Stack Web Developer & MCA Student specialized in MERN Stack, Next.js, React, Node.js, and modern web experiences.",
  keywords: ["Nikhil Sharma", "Nikhil Sharma Web Developer", "Full Stack Developer", "MERN Stack Developer", "Next.js Developer", "React Developer", "Software Engineer", "Freelance Web Developer"],
  authors: [{ name: "Nikhil Sharma" }],
  creator: "Nikhil Sharma",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nikhilsharma.dev", 
    title: "Nikhil Sharma | Full Stack Web Developer",
    description: "Portfolio of Nikhil Sharma, a Full Stack Web Developer specialized in MERN Stack, crafting modern web experiences.",
    siteName: "Nikhil Sharma Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nikhil Sharma | Full Stack Web Developer",
    description: "Portfolio of Nikhil Sharma, a Full Stack Web Developer specialized in MERN Stack.",
    creator: "@nikhilsharma", 
  },
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${syne.variable} ${inter.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
