import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'TruckerCompare',
  description: 'Compare quotes from truckers and transport companies',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <header className="border-b">
          <div className="container flex items-center justify-between py-4">
            <a href="/" className="font-semibold text-lg">TruckerCompare</a>
            <nav className="text-sm space-x-4">
              <a href="/request/new">Post a job</a>
              <a href="/carrier/matches" className="opacity-70">Carrier</a>
            </nav>
          </div>
        </header>
        <main className="container py-8">{children}</main>
      </body>
    </html>
  )
}
