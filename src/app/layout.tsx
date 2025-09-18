import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Event Vendors Directory - Find the Perfect Vendors for Your Event',
  description: 'Discover verified event vendors in India. Find venues, performers, caterers, and more for your special occasions.',
  keywords: 'event vendors, wedding venues, corporate events, party planners, India',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50">
          <header className="bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <div className="flex items-center">
                  <h1 className="text-xl font-bold text-gray-900">
                    Event Vendors Directory
                  </h1>
                </div>
                <nav className="flex space-x-8">
                  <a href="/" className="text-gray-600 hover:text-gray-900">Home</a>
                  <a href="/vendors" className="text-gray-600 hover:text-gray-900">Vendors</a>
                  <a href="/cities" className="text-gray-600 hover:text-gray-900">Cities</a>
                  <a href="/login" className="text-gray-600 hover:text-gray-900">Login</a>
                </nav>
              </div>
            </div>
          </header>
          <main>
            {children}
          </main>
          <footer className="bg-gray-800 text-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <p className="text-center">&copy; 2024 Event Vendors Directory. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
