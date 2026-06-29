import { createContext, useContext, useState, useCallback } from 'react'

const CartUIContext = createContext(null)

export const CartUIProvider = ({ children }) => {
  const [isCartOpen, setIsCartOpen] = useState(false)

  const openCart = useCallback(() => setIsCartOpen(true), [])
  const closeCart = useCallback(() => setIsCartOpen(false), [])
  const toggleCart = useCallback(() => setIsCartOpen((open) => !open), [])

  return (
    <CartUIContext.Provider value={{ isCartOpen, openCart, closeCart, toggleCart }}>
      {children}
    </CartUIContext.Provider>
  )
}

export const useCartUI = () => {
  const ctx = useContext(CartUIContext)
  if (!ctx) {
    throw new Error('useCartUI must be used within a CartUIProvider')
  }
  return ctx
}