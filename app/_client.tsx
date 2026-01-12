"use client"

import type React from "react"
import { Libre_Baskerville, Inter } from "next/font/google"

const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
})

export default function RootLayoutClient({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${libreBaskerville.className} ${inter.className}`}>
      <body className="font-sans">
        <style jsx global>{`
          :root {
            --font-serif: ${libreBaskerville.style.fontFamily};
            --font-sans: ${inter.style.fontFamily};
          }
        `}</style>
        {children}
      </body>
    </html>
  )
}
