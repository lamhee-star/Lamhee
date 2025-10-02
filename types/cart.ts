export interface CartItem {
  id: string
  name: string
  model: string
  image: string
  price: number // Store price as a number for calculations
  limitedTo?: string
  strap?: string
  clasp?: string
  strapSize?: string
  quantity: number
}

export interface CartContextType {
  items: CartItem[]
  addItem: (item: Omit<CartItem, "quantity">) => void
  removeItem: (id: string) => void
  updateItemQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  totalItems: number
  subtotal: number
  vat: number
  totalInclVat: number
}
