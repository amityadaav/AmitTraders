import { useState } from 'react'
import './Sidebar.css'

const CATEGORIES = ['Men', 'Women', 'Kids', 'New Arrivals', 'Sale']
const BRANDS = ['Nike', 'Adidas', 'New Balance', 'Vans', 'Puma']

const Sidebar = ({ onFilterChange }) => {
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedBrands, setSelectedBrands] = useState([])
  const [maxPrice, setMaxPrice] = useState(200)

  const toggle = (list, setList, value) => {
    const next = list.includes(value)
      ? list.filter((item) => item !== value)
      : [...list, value]
    setList(next)
    return next
  }

  const handleCategoryToggle = (value) => {
    const next = toggle(selectedCategories, setSelectedCategories, value)
    onFilterChange?.({ categories: next, brands: selectedBrands, maxPrice })
  }

  const handleBrandToggle = (value) => {
    const next = toggle(selectedBrands, setSelectedBrands, value)
    onFilterChange?.({ categories: selectedCategories, brands: next, maxPrice })
  }

  const handlePriceChange = (e) => {
    const value = Number(e.target.value)
    setMaxPrice(value)
    onFilterChange?.({ categories: selectedCategories, brands: selectedBrands, maxPrice: value })
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <h4>Category</h4>
        <ul>
          {CATEGORIES.map((cat) => (
            <li key={cat}>
              <label className="sidebar-checkbox">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat)}
                  onChange={() => handleCategoryToggle(cat)}
                />
                <span>{cat}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div className="sidebar-section">
        <h4>Price</h4>
        <input
          type="range"
          min="20"
          max="200"
          value={maxPrice}
          onChange={handlePriceChange}
          className="sidebar-range"
        />
        <p className="sidebar-price-label">Up to ${maxPrice}</p>
      </div>

      <div className="sidebar-section">
        <h4>Brand</h4>
        <ul>
          {BRANDS.map((brand) => (
            <li key={brand}>
              <label className="sidebar-checkbox">
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => handleBrandToggle(brand)}
                />
                <span>{brand}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}

export default Sidebar
