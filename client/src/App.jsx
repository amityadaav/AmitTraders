import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import CartModal from './components/common/CartModal'
import Home from './pages/Home'
import BulkOrder from './pages/BulkOrder/BulkOrder'
import ProductPage from './pages/ProductPage/ProductPage'
import Cart from './pages/Cart/Cart'
import Shop from './pages/Shop/Shop'
import Checkout from './pages/Checkout/Checkout'
import Auth from './pages/Auth/Auth'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/"            element={<Home />} />
        <Route path="/bulk-order"  element={<BulkOrder />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart"        element={<Cart />} />

        {/* Shop + category pages all reuse Shop, with an explicit gender prop */}
        <Route path="/shop"  element={<Shop />} />
        <Route path="/men"   element={<Shop gender="men" />} />
        <Route path="/women" element={<Shop gender="women" />} />
        <Route path="/sale"  element={<Shop sale />} />

        <Route path="/checkout" element={<Checkout />} />
        <Route path="/login"    element={<Auth />} />

        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
      <CartModal />
    </div>
  )
}

export default App