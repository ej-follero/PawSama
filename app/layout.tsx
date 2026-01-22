import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Providers } from "./providers"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "PawSama - Reuniting Pets with Their Families Across the Philippines",
  description: "The most emotional, secure, and functional pet reunification platform for all 17 regions. Find your missing pet or help reunite a found pet with their family.",
  keywords: "missing pet, found pet, pet reunification, Philippines, pet rescue, microchip, pet finder",
  authors: [{ name: "PawSama" }],
  openGraph: {
    title: "PawSama - Reuniting Pets with Their Families",
    description: "82,000 pets waiting for their forever reunion. Let's bring them home.",
    type: "website",
    locale: "en_PH",
    siteName: "PawSama",
  },
  twitter: {
    card: "summary_large_image",
    title: "PawSama - Reuniting Pets with Their Families",
    description: "82,000 pets waiting for their forever reunion.",
  },
  manifest: "/manifest.json",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#F4A261",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
