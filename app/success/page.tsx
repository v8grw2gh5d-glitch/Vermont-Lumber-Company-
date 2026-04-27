"use client"

import { useEffect } from "react"
import { useCart } from "@/components/CartContext"
import Link from "next/link"
import { CheckCircle } from "lucide-react"

export default function SuccessPage() {
  const { clearCart } = useCart()

  useEffect(() => {
    clearCart()
  }, [clearCart])

  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-6" />
      <h1 className="text-3xl font-bold text-gray-800 mb-3">Order Confirmed!</h1>
      <p className="text-gray-600 mb-2">
        Thank you for your order. We&apos;ll be in touch shortly to confirm delivery details.
      </p>
      <p className="text-gray-500 text-sm mb-10">
        Questions? Call us at <span className="font-medium">(802) 555-0100</span>
      </p>
      <Link
        href="/products"
        className="bg-amber-600 hover:bg-amber-500 text-white font-semibold px-6 py-3 rounded-md transition-colors"
      >
        Continue Shopping
      </Link>
    </div>
  )
}
