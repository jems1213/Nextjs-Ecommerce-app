'use client'

import { CartProvider } from '../src/context/CartContext'
import { UserProvider } from '../src/context/UserContext'
import { AuthProvider } from '../src/context/AuthContext'
import Navbar from '../src/components/Navbar/Navbar'
import Footer from '../src/components/Footer/Footer'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './globals.css'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <AuthProvider>
          <UserProvider>
            <CartProvider>
              <Navbar />
              <main>{children}</main>
              <Footer />
              <ToastContainer />
            </CartProvider>
          </UserProvider>
        </AuthProvider>
      </body>
    </html>
  )
}