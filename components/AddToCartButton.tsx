"use client"

import { useState } from "react"
import { useCart } from "@/components/CartContext"
import type { Product } from "@/lib/products"
import { ShoppingCart, Check } from "lucide-react"

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [boardFeet, setBoardFeet] = useState(product.minBoardFeet)
  const [added, setAdded] = useState(false)

  function handleAdd() {
    addItem({
      productId: product.id,
      name: product.name,
      pricePerBoardFoot: product.pricePerBoardFoot,
      boardFeet,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const total = (product.pricePerBoardFoot * boardFeet).toFixed(2)

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <label className="text-sm font-medium text-gray-700">Board Feet</label>
        <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
          <button
            onClick={() => setBoardFeet((v) => Math.max(product.minBoardFeet, v - product.minBoardFeet))}
            className="px-3 py-2 bg-gray-100 hover:bg-gray-200 transition-colors font-bold text-lg leading-none"
          >
            −
          </button>
          <input
            type="number"
            value={boardFeet}
            min={product.minBoardFeet}
            step={product.minBoardFeet}
            onChange={(e) => setBoardFeet(Math.max(product.minBoardFeet, Number(e.target.value)))}
            className="w-20 text-center py-2 border-x border-gray-300 focus:outline-none"
          />
          <button
            onClick={() => setBoardFeet((v) => v + product.minBoardFeet)}
            className="px-3 py-2 bg-gray-100 hover:bg-gray-200 transition-colors font-bold text-lg leading-none"
          >
            +
          </button>
        </div>
        <span className="text-sm text-gray-500">min. {product.minBoardFeet} bf</span>
      </div>

      <div className="text-lg font-semibold text-gray-800">
        Subtotal: <span className="text-green-800">${total}</span>
      </div>

      <button
        onClick={handleAdd}
        disabled={!product.inStock}
        className={`w-full flex items-center justify-center gap-2 py-3 px-6 rounded-md font-semibold text-white transition-all ${
          added
            ? "bg-green-600"
            : product.inStock
            ? "bg-amber-600 hover:bg-amber-500 active:scale-95"
            : "bg-gray-400 cursor-not-allowed"
        }`}
      >
        {added ? (
          <>
            <Check className="w-5 h-5" />
            Added to Cart
          </>
        ) : (
          <>
            <ShoppingCart className="w-5 h-5" />
            {product.inStock ? "Add to Cart" : "Out of Stock"}
          </>
        )}
      </button>
    </div>
  )
}
