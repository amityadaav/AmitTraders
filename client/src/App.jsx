import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import CartModal from './components/common/CartModal'
import Home from './pages/Home'
import BulkOrder from './pages/BulkOrder'
import ProductPage from './pages/ProductPage/ProductPage'
import Shop from './pages/Shop/Shop'
import Checkout from './pages/Checkout/Checkout'
import Cart from './pages/Cart/Cart'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/"            element={<Home />} />
        <Route path="/bulk-order"  element={<BulkOrder />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/shop" element={<Shop/>}/>
        <Route path='/Checkout' element={<Checkout/>} />
        <Route path="/cart"        element={<Cart />} />
        <Route path="*"            element={<Home />} />
      </Routes>
      <Footer />
      <CartModal />
    </div>
  )
}

export default App