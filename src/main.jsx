import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import './index.css'
import { router } from './app/routes'
import { UIProvider } from './context/UIContext'
import { CartProvider } from './context/CartContext'

createRoot(document.getElementById('root')).render(
  <UIProvider>
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  </UIProvider>
)
