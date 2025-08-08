import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { ReactQueryProvider } from "@/components/react-query-provider"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Pokemon Discovery App",
  description: "Discover Pokemon and build your collection!",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <ReactQueryProvider>
            <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
              <div className="container flex h-14 items-center">
                <nav className="flex items-center space-x-4 lg:space-x-6">
                  <Link href="/" className="text-lg font-bold">
                    Pokemon Discovery
                  </Link>
                  <Link href="/collection">
                    <Button variant="ghost">My Collection</Button>
                  </Link>
                </nav>
              </div>
            </header>
            <main className="container py-8">{children}</main>
          </ReactQueryProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
