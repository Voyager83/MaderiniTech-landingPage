import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react"

const generator = "landingpage-project"

export const metadata: Metadata = {
  title: "Maderini - Consultoria de TI e Desenvolvimento Web",
  description:
    "Soluções de TI e desenvolvimento sob medida para o seu negócio. Transformando ideias em código robusto e experiências digitais incríveis.",
  generator: generator,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
