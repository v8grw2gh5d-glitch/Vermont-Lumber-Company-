import Stripe from "stripe"
import { NextRequest } from "next/server"
import type { CartItem } from "@/lib/cart"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(req: NextRequest) {
  const { items } = (await req.json()) as { items: CartItem[] }

  if (!items?.length) {
    return Response.json({ error: "Cart is empty" }, { status: 400 })
  }

  const lineItems = items.map((item) => ({
    price_data: {
      currency: "usd",
      product_data: {
        name: item.name,
        description: `${item.boardFeet} board feet`,
      },
      unit_amount: Math.round(item.pricePerBoardFoot * 100),
    },
    quantity: item.boardFeet,
  }))

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: lineItems,
    mode: "payment",
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/cart`,
    shipping_address_collection: {
      allowed_countries: ["US"],
    },
    metadata: {
      source: "vermont-lumber-website",
    },
  })

  return Response.json({ url: session.url })
}
