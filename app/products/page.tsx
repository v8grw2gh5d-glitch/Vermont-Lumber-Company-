import Link from "next/link"
import { products } from "@/lib/products"
import { TreePine } from "lucide-react"

export const metadata = {
  title: "Products | Green Mountain Lumber",
}

export default function ProductsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-2">Our Lumber</h1>
      <p className="text-gray-500 mb-10">All species harvested and milled in Vermont. Prices listed per board foot.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.slug}`}
            className="group border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white"
          >
            <div className="h-44 bg-amber-100 flex items-center justify-center relative">
              <TreePine className="w-14 h-14 text-amber-700 group-hover:scale-110 transition-transform" />
              {!product.inStock && (
                <div className="absolute top-3 right-3 bg-gray-600 text-white text-xs px-2 py-1 rounded">
                  Out of Stock
                </div>
              )}
            </div>
            <div className="p-5">
              <p className="text-xs text-gray-400 italic mb-1">{product.species}</p>
              <h2 className="font-bold text-lg text-gray-800 mb-2">{product.name}</h2>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">{product.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-green-800 font-semibold text-lg">
                  ${product.pricePerBoardFoot.toFixed(2)}<span className="text-sm font-normal text-gray-500"> / bf</span>
                </span>
                <span className="text-sm text-amber-700 font-medium group-hover:underline">
                  {product.inStock ? "Order Now →" : "Learn More →"}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
