export type Product = {
  id: string
  slug: string
  name: string
  species: string
  description: string
  pricePerBoardFoot: number
  minBoardFeet: number
  image: string
  inStock: boolean
  details: string[]
}

export const products: Product[] = [
  {
    id: "eastern-white-pine",
    slug: "eastern-white-pine",
    name: "Eastern White Pine",
    species: "Pinus strobus",
    description: "Vermont-grown Eastern White Pine, straight-grained and easy to work. Ideal for framing, sheathing, and interior finish work.",
    pricePerBoardFoot: 3.25,
    minBoardFeet: 50,
    image: "/images/eastern-white-pine.jpg",
    inStock: true,
    details: [
      "Air-dried or kiln-dried available",
      "Grades: Select, #1 Common, #2 Common",
      "Widths: 4\" to 12\"",
      "Lengths: 8' to 16'",
    ],
  },
  {
    id: "hard-maple",
    slug: "hard-maple",
    name: "Vermont Hard Maple",
    species: "Acer saccharum",
    description: "Dense, creamy-white hardwood from Vermont's sugar maple forests. Prized for flooring, cabinetry, and furniture.",
    pricePerBoardFoot: 6.50,
    minBoardFeet: 20,
    image: "/images/hard-maple.jpg",
    inStock: true,
    details: [
      "4/4 through 8/4 thickness",
      "Select and Better grade",
      "Random widths 4\" and up",
      "Random lengths 6' and up",
    ],
  },
  {
    id: "white-ash",
    slug: "white-ash",
    name: "White Ash",
    species: "Fraxinus americana",
    description: "Straight-grained, shock-resistant hardwood. Excellent for tool handles, sporting goods, and decorative woodworking.",
    pricePerBoardFoot: 5.75,
    minBoardFeet: 20,
    image: "/images/white-ash.jpg",
    inStock: true,
    details: [
      "4/4 through 8/4 thickness",
      "Select and Better grade",
      "Random widths 3\" and up",
      "Random lengths 6' and up",
    ],
  },
  {
    id: "red-oak",
    slug: "red-oak",
    name: "Northern Red Oak",
    species: "Quercus rubra",
    description: "Classic hardwood with a rich reddish-brown tone. Versatile for flooring, furniture, millwork, and cabinetry.",
    pricePerBoardFoot: 5.25,
    minBoardFeet: 20,
    image: "/images/red-oak.jpg",
    inStock: true,
    details: [
      "4/4 through 8/4 thickness",
      "Select and Better, #1 Common",
      "Random widths 3\" and up",
      "Random lengths 6' and up",
    ],
  },
  {
    id: "eastern-hemlock",
    slug: "eastern-hemlock",
    name: "Eastern Hemlock",
    species: "Tsuga canadensis",
    description: "Strong, durable softwood widely used for structural timbers, beams, and barn framing. A Vermont building staple.",
    pricePerBoardFoot: 2.75,
    minBoardFeet: 100,
    image: "/images/eastern-hemlock.jpg",
    inStock: true,
    details: [
      "Green or air-dried",
      "Structural and appearance grades",
      "Heavy timber sizes available",
      "Custom milling available",
    ],
  },
  {
    id: "yellow-birch",
    slug: "yellow-birch",
    name: "Yellow Birch",
    species: "Betula alleghaniensis",
    description: "Fine-textured hardwood with a warm golden hue. Popular for kitchen cabinets, doors, and turned goods.",
    pricePerBoardFoot: 5.50,
    minBoardFeet: 20,
    image: "/images/yellow-birch.jpg",
    inStock: false,
    details: [
      "4/4 through 6/4 thickness",
      "Select and Better grade",
      "Random widths 3\" and up",
      "Random lengths 6' and up",
    ],
  },
]

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}
