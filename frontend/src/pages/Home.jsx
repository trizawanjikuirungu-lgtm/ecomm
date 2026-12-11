import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, money } from '../api'
import ProductImage from '../components/ProductImage'

export default function Home({ addToCart }) {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api('/categories/').then(setCategories).catch((err) => setError(err.message))
  }, [])

  useEffect(() => {
    // ignore old responses if the user is still typing
    let current = true
    const params = new URLSearchParams({ search, category })
    api(`/products/?${params}`)
      .then((data) => current && setProducts(data))
      .catch((err) => current && setError(err.message))
      .finally(() => current && setLoading(false))
    return () => {
      current = false
    }
  }, [search, category])

  return (
    <>
      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      {error && <p className="error">{error}</p>}
      {loading && <p>Loading...</p>}
      {!loading && !error && products.length === 0 && <p>No products found.</p>}

      <div className="grid">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <Link to={`/products/${product.id}`}>
              <ProductImage product={product} />
              <h3>{product.name}</h3>
            </Link>
            <p className="price">{money(product.price)}</p>
            <button disabled={product.stock === 0} onClick={() => addToCart(product)}>
              {product.stock === 0 ? 'Out of stock' : 'Add to cart'}
            </button>
          </div>
        ))}
      </div>
    </>
  )
}
