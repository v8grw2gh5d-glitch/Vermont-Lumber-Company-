import { notFound } from "next/navigation"
import { getProduct, products } from "@/lib/products"
import AddToCartButton from "@/components/AddToCartButton"
import Link from "next/link"
import { TreePine, CheckCircle, XCircle } from "lucide-react"

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata(props: PageProps<"/products/[slug]">) {
  const { slug } = await props.params
  const product = getProduct(slug)
  if (!product) return {}
  return { title: `${product.name} | Green Mountain Lumber` }
}

export default async function ProductPage(props: PageProps<"/products/[slug]">) {
  const { slug } = await props.params
  const product = getProduct(slug)
  if (!product) notFound()

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <Link href="/products" className="text-green-700 hover:text-green-900 text-sm mb-8 inline-block">
        ← Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image placeholder */}
        <div className="h-80 bg-amber-100 rounded-xl flex items-center justify-center">
          <TreePine className="w-28 h-28 text-amber-700" />
        </div>

        {/* Details */}
        <div>
          <p className="text-sm text-gray-400 italic mb-1">{product.species}</p>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            {product.inStock ? (
              <><CheckCircle className="w-4 h-4 text-green-600" /><span className="text-green-700 text-sm font-medium">In Stock</span></>
            ) : (
              <><XCircle className="w-4 h-4 text-gray-400" /><span className="text-gray-500 text-sm">Out of Stock</span></>
            )}
          </div>

          <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

          <div className="text-2xl font-bold text-green-800 mb-6">
            ${product.pricePerBoardFoot.toFixed(2)} <span className="text-base font-normal text-gray-500">per board foot</span>
          </div>

          <ul className="space-y-2 mb-8">
            {product.details.map((detail) => (
              <li key={detail} className="flex items-start gap-2 text-sm text-gray-600">
                <span className="text-green-600 mt-0.5">✓</span>
                {detail}
              </li>
            ))}
          </ul>

          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  )
}
