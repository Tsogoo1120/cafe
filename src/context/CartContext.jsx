import { createContext, useContext, useState } from 'react'
const CartContext = createContext(null)
export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const add = (item) => setItems((x) => [...x, item])
  const remove = (id) => setItems((x) => x.filter((i) => i.id !== id))
  return <CartContext.Provider value={{ items, add, remove }}>{children}</CartContext.Provider>
}
export const useCart = () => useContext(CartContext)
