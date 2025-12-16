import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Link from "next/link"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Memory Grid - Brain Training Game",
  description: "Train your visual memory and concentration with this brain memory game",
  generator: "nurmhm",
  icons: {
    icon: [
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
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
     
             <div className="text-center text-xs text-muted-foreground py-2">
              <Link href="https://github.com/nurmhm" target="_blank" rel="noopener noreferrer">
                Developed by Akash
              </Link>
        
        </div>
      </body>
    </html>
  )
}
