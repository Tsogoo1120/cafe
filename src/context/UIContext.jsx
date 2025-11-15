import { createContext, useContext, useState } from 'react'
const UIContext = createContext(null)
export function UIProvider({ children }) {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  return <UIContext.Provider value={{ dialogOpen, setDialogOpen, drawerOpen, setDrawerOpen }}>{children}</UIContext.Provider>
}
export const useUI = () => useContext(UIContext)
