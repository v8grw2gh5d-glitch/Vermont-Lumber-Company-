export type CartItem = {
  productId: string
  name: string
  pricePerBoardFoot: number
  boardFeet: number
}

export function cartTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.pricePerBoardFoot * item.boardFeet, 0)
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents)
}
