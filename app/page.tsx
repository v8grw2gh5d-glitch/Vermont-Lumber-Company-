import Link from "next/link"
import { products } from "@/lib/products"
import { TreePine, Truck, Award, Phone } from "lucide-react"

export default function HomePage() {
  const featured = products.filter((p) => p.inStock).slice(0, 3)

  return (
    <div>
      {/* Hero */}
      <section className="bg-green-900 text-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Vermont Lumber,<br />
            <span className="text-amber-400">Straight from Our Mill</span>
          </h1>
          <p className="text-green-200 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Family-owned since 1978. We harvest, mill, and sell premium Vermont hardwoods and softwoods — direct to you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="bg-amber-600 hover:bg-amber-500 text-white font-semibold px-8 py-4 rounded-md transition-colors text-lg"
            >
              Shop Lumber
            </Link>
            <Link
              href="/#about"
              className="border border-green-400 hover:bg-green-800 text-white font-semibold px-8 py-4 rounded-md transition-colors text-lg"
            >
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="py-16 px-4 bg-stone-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <TreePine className="w-10 h-10 text-green-700 mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">Vermont-Grown</h3>
            <p className="text-gray-600 text-sm">All timber sourced from sustainably managed Vermont forests. Traceable from forest to your project.</p>
          </div>
          <div className="text-center p-6">
            <Award className="w-10 h-10 text-green-700 mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">Mill-Direct Quality</h3>
            <p className="text-gray-600 text-sm">No middlemen. We mill every board ourselves and stand behind the quality with 45+ years of experience.</p>
          </div>
          <div className="text-center p-6">
            <Truck className="w-10 h-10 text-green-700 mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">Delivery Available</h3>
            <p className="text-gray-600 text-sm">We deliver throughout Vermont and northern New England. Will-call pickup always welcome at the mill.</p>
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold text-gray-800">Featured Species</h2>
            <Link href="/products" className="text-green-700 hover:text-green-900 font-medium text-sm transition-colors">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featured.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="group border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white"
              >
                <div className="h-48 bg-amber-100 flex items-center justify-center">
                  <TreePine className="w-16 h-16 text-amber-700 group-hover:scale-110 transition-transform" />
                </div>
                <div className="p-5">
                  <p className="text-xs text-gray-500 italic mb-1">{product.species}</p>
                  <h3 className="font-bold text-lg text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-green-800 font-semibold">${product.pricePerBoardFoot.toFixed(2)} / bf</span>
                    <span className="text-sm text-amber-700 font-medium group-hover:underline">View Details →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 px-4 bg-stone-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">A Family Legacy in Vermont Lumber</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            Green Mountain Lumber was founded in 1978 by Robert and Claire Dupont on 200 acres in Stowe, Vermont. What started as a small portable sawmill operation has grown into one of Vermont&apos;s most trusted sources for quality hardwoods and softwoods — but we&apos;ve never lost that family feel.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            Today, the third generation runs the mill with the same values: honest pricing, sustainable harvesting, and lumber you can count on. Every board is graded, measured, and handled with care before it leaves our yard.
          </p>
          <div className="flex items-center justify-center gap-2 text-green-700 font-semibold">
            <Phone className="w-5 h-5" />
            <span>Call us: (802) 555-0100</span>
          </div>
        </div>
      </section>
    </div>
  )
}
