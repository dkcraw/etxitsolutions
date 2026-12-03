import type React from "react"
import type { Metadata } from "next"
import { Inter, Montserrat } from "next/font/google"
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  localBusinessJsonLd,
} from "@/lib/site"
import "./globals.css"

const fontBody = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" })
const fontDisplay = Montserrat({ subsets: ["latin"], weight: ["500"], variable: "--font-display", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  generator: "v0.app",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/modern-office-workspace-with-computers-and-technol.jpg",
        alt: "ETX IT Solutions — managed IT and cybersecurity in Lufkin, Texas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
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
      <body className={`${fontBody.variable} ${fontDisplay.variable} font-sans antialiased`}>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}.about-c-statement span{opacity:1!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  )
}
