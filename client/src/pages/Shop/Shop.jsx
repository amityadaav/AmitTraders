import { useState, useMemo } from 'react'
import { FaSearch, FaSlidersH, FaTimes } from 'react-icons/fa'
import { featuredProducts, latestProducts } from '../../services/productService'
import ProductCard from '../../components/common/ProductCard'
import './Shop.css'

const allProducts = [...featuredProducts, ...latestProducts]

const SORT_OPTIONS = [
  { value: 'default',    label: 'Featured' },
  { value: 'price-asc',  label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Top Rated' },
  { value: 'name',       label: 'Name: A–Z' },
]

const PRICE_RANGES = [
  { label: 'All prices', min: 0,   max: Infinity },
  { label: 'Under $100', min: 0,   max: 100 },
  { label: '$100–$110',  min: 100, max: 110 },
  { label: 'Over $110',  min: 110, max: Infinity },
]

const BADGES = ['All', 'New', 'Bestseller', 'Hot', 'Trending', 'Popular']

const Shop = () => {
  const [search,     setSearch]     = useState('')
  const [sort,       setSort]       = useState('default')
  const [priceIdx,   setPriceIdx]   = useState(0)
  const [badge,      setBadge]      = useState('All')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filtered = useMemo(() => {
    let list = [...allProducts]

    // search
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.description && p.description.toLowerCase().includes(q)),
      )
    }

    // badge
    if (badge !== 'All') {
      list = list.filter((p) => p.badge === badge)
    }

    // price
    const { min, max } = PRICE_RANGES[priceIdx]
    list = list.filter((p) => p.price >= min && p.price <= max)

    // sort
    switch (sort) {
      case 'price-asc':  list.sort((a, b) => a.price - b.price);         break
      case 'price-desc': list.sort((a, b) => b.price - a.price);         break
      case 'rating':     list.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0)); break
      case 'name':       list.sort((a, b) => a.name.localeCompare(b.name)); break
      default: break
    }

    return list
  }, [search, sort, priceIdx, badge])

  const clearFilters = () => {
    setSearch('')
    setSort('default')
    setPriceIdx(0)
    setBadge('All')
  }

  const hasActiveFilters = search || sort !== 'default' || priceIdx !== 0 || badge !== 'All'

  return (
    <div className="shop-page container">
      {/* ── Page title ── */}
      <div className="shop-hero">
        <h1>All Shoes</h1>
        <p>{allProducts.length} styles — find your perfect pair</p>
      </div>

      {/* ── Toolbar ── */}
      <div className="shop-toolbar">
        {/* Search */}
        <div className="shop-search-wrap">
          <FaSearch className="shop-search-icon" />
          <input
            className="shop-search"
            type="text"
            placeholder="Search shoes…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="shop-search-clear" onClick={() => setSearch('')}>
              <FaTimes />
            </button>
          )}
        </div>

        {/* Sort */}
        <select
          className="shop-sort"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        {/* Filter toggle (mobile) */}
        <button
          className={`shop-filter-toggle ${filtersOpen ? 'active' : ''}`}
          onClick={() => setFiltersOpen((v) => !v)}
        >
          <FaSlidersH /> Filters
        </button>
      </div>

      {/* ── Filter bar ── */}
      <div className={`shop-filters ${filtersOpen ? 'open' : ''}`}>
        {/* Badge filter */}
        <div className="shop-filter-group">
          <span className="shop-filter-label">Collection</span>
          <div className="shop-filter-pills">
            {BADGES.map((b) => (
              <button
                key={b}
                className={`shop-pill ${badge === b ? 'active' : ''}`}
                onClick={() => setBadge(b)}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        {/* Price filter */}
        <div className="shop-filter-group">
          <span className="shop-filter-label">Price</span>
          <div className="shop-filter-pills">
            {PRICE_RANGES.map((r, i) => (
              <button
                key={r.label}
                className={`shop-pill ${priceIdx === i ? 'active' : ''}`}
                onClick={() => setPriceIdx(i)}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {hasActiveFilters && (
          <button className="shop-clear-btn" onClick={clearFilters}>
            <FaTimes /> Clear all
          </button>
        )}
      </div>

      {/* ── Results count ── */}
      <div className="shop-results-bar">
        <span>{filtered.length} product{filtered.length !== 1 ? 's' : ''}</span>
        {hasActiveFilters && (
          <button className="shop-clear-link" onClick={clearFilters}>
            Clear filters
          </button>
        )}
      </div>

      {/* ── Grid ── */}
      {filtered.length > 0 ? (
        <div className="shop-grid">
          {filtered.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      ) : (
        <div className="shop-no-results">
          <p>No products match your filters.</p>
          <button onClick={clearFilters}>Clear filters</button>
        </div>
      )}
    </div>
  )
}

export default Shop