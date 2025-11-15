import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import Home from '../pages/Home/Home'
import Menu from '../pages/Menu/Menu'
import Booking from '../pages/Booking/Booking'
import Wholesale from '../pages/Wholesale/Wholesale'
import About from '../pages/About/About'
import Contact from '../pages/Contact/Contact'
import Admin from '../pages/Admin/Admin'

export const router = createBrowserRouter([
  { path: '/', element: <App />, children: [
    { index: true, element: <Home /> },
    { path: 'menu', element: <Menu /> },
    { path: 'booking', element: <Booking /> },
    { path: 'wholesale', element: <Wholesale /> },
    { path: 'about', element: <About /> },
    { path: 'contact', element: <Contact /> },
    { path: 'admin', element: <Admin /> },
  ]}
])