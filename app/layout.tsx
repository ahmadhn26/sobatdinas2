import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/contexts/auth-context"
import { MobileNav } from "@/components/mobile-nav"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Sobat Dinas - Platform Tryout SKD Terpercaya",
  description:
    "Tryout SKD terakurat dengan sistem CAT, soal HOTS terbaru, dan analisis mendalam untuk sukses CPNS & Sekolah Kedinasan.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <AuthProvider>
          <MobileNav />
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
