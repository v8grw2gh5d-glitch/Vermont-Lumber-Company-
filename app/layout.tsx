import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"
import { CartProvider } from "@/components/CartContext"
import Navbar from "@/components/Navbar"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" })

export const metadata: Metadata = {
  title: "Green Mountain Lumber | Vermont Hardwoods & Softwoods",
  description: "Family-owned Vermont lumber company. Premium hardwoods and softwoods direct from our mill.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="bg-green-900 text-green-200 py-8 mt-16">
            <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
              <div>
                <h3 className="text-white font-semibold mb-2">Green Mountain Lumber</h3>
                <p>Family-owned and operated since 1978.</p>
                <p className="mt-1">Vermont-grown, Vermont-milled.</p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">Quick Links</h3>
                <ul className="space-y-1">
                  <li><a href="/products" className="hover:text-white transition-colors">Products</a></li>
                  <li><a href="/#about" className="hover:text-white transition-colors">About Us</a></li>
                  <li><a href="/#contact" className="hover:text-white transition-colors">Contact</a></li>
                </ul>
              </div>
              <div id="contact">
                <h3 className="text-white font-semibold mb-2">Contact Us</h3>
                <p>123 Mill Road</p>
                <p>Stowe, Vermont 05672</p>
                <p className="mt-1">(802) 555-0100</p>
                <p>info@greenmountainlumber.com</p>
              </div>
            </div>
            <div className="text-center text-green-400 text-xs mt-8">
              © {new Date().getFullYear()} Green Mountain Lumber Co. All rights reserved.
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  )
}
