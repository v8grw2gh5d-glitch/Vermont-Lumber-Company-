"use client"

import { useCart } from "@/components/CartContext"
import { cartTotal, formatPrice } from "@/lib/cart"
import Link from "next/link"
import { Trash2, ShoppingCart } from "lucide-react"
import { useState } from "react"

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart } = useCart()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const total = cartTotal(items)

  async function handleCheckout() {
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Checkout failed")
      window.location.href = data.url
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong")
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h1>
        <p className="text-gray-500 mb-8">Add some lumber to get started.</p>
        <Link href="/products" className="bg-amber-600 hover:bg-amber-500 text-white font-semibold px-6 py-3 rounded-md transition-colors">
          Browse Products
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Your Cart</h1>

      <div className="space-y-4 mb-8">
        {items.map((item) => (
          <div key={item.productId} className="flex items-center gap-4 bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex-1">
              <h3 className="font-semibold text-gray-800">{item.name}</h3>
              <p className="text-sm text-gray-500">${item.pricePerBoardFoot.toFixed(2)} / bf</p>
            </div>
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600">bf:</label>
              <input
                type="number"
                value={item.boardFeet}
                min={1}
                onChange={(e) => updateQuantity(item.productId, Math.max(1, Number(e.target.value)))}
                className="w-20 border border-gray-300 rounded px-2 py-1 text-center text-sm"
              />
            </div>
            <div className="text-right min-w-[80px]">
              <p className="font-semibold text-green-800">
                {formatPrice(item.pricePerBoardFoot * item.boardFeet)}
              </p>
            </div>
            <button
              onClick={() => removeItem(item.productId)}
              className="text-gray-400 hover:text-red-500 transition-colors p-1"
              aria-label="Remove item"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="bg-stone-50 rounded-lg p-6">
        <div className="flex items-center justify-between text-lg font-bold text-gray-800 mb-6">
          <span>Total</span>
          <span className="text-green-800">{formatPrice(total)}</span>
        </div>

        {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

        <button
          onClick={handleCheckout}
          disabled={loading}
          className="w-full bg-amber-600 hover:bg-amber-500 disabled:bg-gray-300 text-white font-semibold py-4 rounded-md transition-colors text-lg"
        >
          {loading ? "Redirecting to checkout…" : "Proceed to Checkout"}
        </button>

        <button
          onClick={clearCart}
          className="w-full mt-3 text-sm text-gray-500 hover:text-red-500 transition-colors"
        >
          Clear cart
        </button>
      </div>
    </div>
  )
}
