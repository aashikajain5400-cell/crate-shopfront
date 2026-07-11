import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'crate_cart_v1'

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    // Corrupt or inaccessible storage shouldn't crash the app
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadInitialCart)

  // Phase 3 — sync every cart mutation back to localStorage so the
  // cart survives a refresh.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Storage full or blocked — fail silently, cart still works in-memory
    }
  }, [items])

  function addToCart(product, quantity = 1) {
    setItems((prev) => {
      const existing = prev.find((line) => line.id === product.id)
      if (existing) {
        return prev.map((line) =>
          line.id === product.id
            ? { ...line, quantity: line.quantity + quantity }
            : line
        )
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          quantity,
        },
      ]
    })
  }

  function removeFromCart(id) {
    setItems((prev) => prev.filter((line) => line.id !== id))
  }

  function updateQuantity(id, quantity) {
    if (quantity < 1) return removeFromCart(id)
    setItems((prev) =>
      prev.map((line) => (line.id === id ? { ...line, quantity } : line))
    )
  }

  function clearCart() {
    setItems([])
  }

  const totalItems = items.reduce((sum, line) => sum + line.quantity, 0)
  const totalPrice = items.reduce(
    (sum, line) => sum + line.quantity * line.price,
    0
  )

  const value = {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}
