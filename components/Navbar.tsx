"use client"

import Link from "next/link"
import { useCart } from "@/components/CartContext"
import { ShoppingCart, TreePine, Menu, X } from "lucide-react"
import { useState } from "react"

export default function Navbar() {
  const { itemCount } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-green-900 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight hover:text-green-200 transition-colors">
          <TreePine className="w-6 h-6" />
          <span>Green Mountain Lumber</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/products" className="hover:text-green-200 transition-colors">Products</Link>
          <Link href="/#about" className="hover:text-green-200 transition-colors">About</Link>
          <Link href="/#contact" className="hover:text-green-200 transition-colors">Contact</Link>
          <Link href="/cart" className="relative flex items-center gap-1 bg-amber-600 hover:bg-amber-500 transition-colors px-4 py-2 rounded-md">
            <ShoppingCart className="w-4 h-4" />
            <span>Cart</span>
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 hover:text-green-200"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-green-800 px-4 pb-4 flex flex-col gap-3 text-sm font-medium">
          <Link href="/products" className="py-2 hover:text-green-200" onClick={() => setMenuOpen(false)}>Products</Link>
          <Link href="/#about" className="py-2 hover:text-green-200" onClick={() => setMenuOpen(false)}>About</Link>
          <Link href="/#contact" className="py-2 hover:text-green-200" onClick={() => setMenuOpen(false)}>Contact</Link>
          <Link href="/cart" className="py-2 flex items-center gap-2 hover:text-green-200" onClick={() => setMenuOpen(false)}>
            <ShoppingCart className="w-4 h-4" />
            Cart {itemCount > 0 && `(${itemCount} bf)`}
          </Link>
        </div>
      )}
    </nav>
  )
}
