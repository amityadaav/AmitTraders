import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FaFilter, FaTimes, FaTags, FaStar, FaSlidersH } from 'react-icons/fa'
import { getAllProducts, getCategories } from '../../services/productService'
import ProductCard from '../../components/common/ProductCard'
import './Shop.css'

const PAGE_CONTENT = {
  men: {
    eyebrow: "MEN'S COLLECTION",
    title: "Step Up Your Game",
    sub: 'Built for movement, made for everyday — explore our full range of men\'s footwear.',
  },
  women: {
    eyebrow: "WOMEN'S COLLECTION",
    title: "Comfort Meets Style",
    sub: 'From the gym to the street, find the pair that keeps up with you.',
  },
  sale: {
    eyebrow: 'LIMITED TIME',
    title: 'Shoes on Sale',
    sub: 'Your favorite styles, now at a better price. Grab them before they\'re gone.',
  },
  default: {
    eyebrow: 'FULL COLLECTION',
    title: 'Shop All Shoes',
    sub: 'Every style we carry, all in one place — filter by category, price, or rating.',
  },
}

/**
 * gender: 'men' | 'women' | undefined — e.g. <Shop gender="men" />
 * sale: boolean — e.g. <Shop sale />
 */
const Shop = ({ gender, sale }) => {
  const [searchParams, setSearchParams] = useSearchParams()

  const [showFilters, setShowFilters] = useState(false)
  const [category, setCategory] = useState(searchParams.get('category') || '')
  const [maxPrice, setMaxPrice] = useState(150)
  const [minRating, setMinRating] = useState(0)
  const [sortBy, setSortBy] = useState('default')

  const isSalePage = !!sale
  const genderFilter = gender === 'men' || gender === 'women' ? gender : null

  const categories = useMemo(() => getCategories(), [])
  const allProducts = useMemo(() => getAllProducts(), [])

  const filtered = useMemo(() => {
    let list = allProducts.filter((p) => {
      if (genderFilter && p.gender !== genderFilter) return false
      if (isSalePage && !p.onSale) return false
      if (category && p.category !== category) return false
      if (p.price > maxPrice) return false
      if ((p.rating ?? 0) < minRating) return false
      return true
    })

    switch (sortBy) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price)
        break
      case 'rating':
        list = [...list].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
        break
      default:
        break
    }

    return list
  }, [allProducts, genderFilter, isSalePage, category, maxPrice, minRating, sortBy])

  const content = isSalePage
    ? PAGE_CONTENT.sale
    : PAGE_CONTENT[gender] || PAGE_CONTENT.default

  const clearFilters = () => {
    setCategory('')
    setMaxPrice(150)
    setMinRating(0)
    setSortBy('default')
    setSearchParams({})
  }

  const hasActiveFilters = category || maxPrice < 150 || minRating > 0

  return (
    <main className="shop-page">
      {/* ── Hero ── */}
      <section className="shop-hero">
        <div className="container shop-hero-inner">
          <span className="shop-eyebrow">{content.eyebrow}</span>
          <h1>{content.title}</h1>
          <p>{content.sub}</p>
        </div>
      </section>

      {/* ── Toolbar ── */}
      <section className="container shop-toolbar">
        <p className="shop-count">{filtered.length} product{filtered.length !== 1 ? 's' : ''} found</p>

        <div className="shop-toolbar-actions">
          <select
            className="shop-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

          <button className="shop-filter-toggle" onClick={() => setShowFilters((s) => !s)}>
            <FaFilter /> Filters
            {hasActiveFilters && <span className="shop-filter-dot" />}
          </button>
        </div>
      </section>

      {/* ── Body ── */}
      <section className="container shop-body">
        {/* Sidebar */}
        <aside className={`shop-sidebar ${showFilters ? 'open' : ''}`}>
          <div className="shop-sidebar-header">
            <h3><FaSlidersH /> Filters</h3>
            <button className="shop-sidebar-close" onClick={() => setShowFilters(false)}>
              <FaTimes />
            </button>
          </div>

          <div className="shop-filter-group">
            <h4><FaTags /> Category</h4>
            <div className="shop-filter-options">
              <label className="shop-radio">
                <input type="radio" name="category" checked={category === ''} onChange={() => setCategory('')} />
                All
              </label>
              {categories.map((c) => (
                <label className="shop-radio" key={c}>
                  <input type="radio" name="category" checked={category === c} onChange={() => setCategory(c)} />
                  {c.charAt(0).toUpperCase() + c.slice(1)}
                </label>
              ))}
            </div>
          </div>

          <div className="shop-filter-group">
            <h4>Max Price <span className="shop-filter-value">${maxPrice}</span></h4>
            <input
              type="range"
              min="50"
              max="150"
              step="5"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="shop-range"
            />
          </div>

          <div className="shop-filter-group">
            <h4><FaStar /> Minimum Rating</h4>
            <div className="shop-filter-options">
              {[0, 4, 4.5].map((r) => (
                <label className="shop-radio" key={r}>
                  <input type="radio" name="rating" checked={minRating === r} onChange={() => setMinRating(r)} />
                  {r === 0 ? 'Any' : `${r}+ stars`}
                </label>
              ))}
            </div>
          </div>

          {hasActiveFilters && (
            <button className="shop-clear-btn" onClick={clearFilters}>
              Clear all filters
            </button>
          )}
        </aside>

        {/* Grid */}
        <div className="shop-grid-wrap">
          {filtered.length === 0 ? (
            <div className="shop-empty">
              <p>No products match your filters.</p>
              <button onClick={clearFilters}>Clear filters</button>
            </div>
          ) : (
            <div className="shop-grid">
              {filtered.map((product) => (
                <ProductCard product={product} key={product.id} />
              ))}
            </div>
          )}
        </div>
      </section>

      {showFilters && <div className="shop-overlay" onClick={() => setShowFilters(false)} />}
    </main>
  )
}

export default Shop