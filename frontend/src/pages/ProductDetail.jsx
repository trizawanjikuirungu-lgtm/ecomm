import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api, money } from '../api'
import ProductImage from '../components/ProductImage'

export default function ProductDetail({ addToCart }) {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [error, setError] = useState('')
  const [added, setAdded] = useState(false)

  useEffect(() => {
    api(`/products/${id}/`).then(setProduct).catch(() => setError('Product not found.'))
  }, [id])

  if (error) return <p className="error">{error}</p>
  if (!product) return <p>Loading...</p>

  function handleAdd() {
    addToCart(product)
    setAdded(true)
  }

  return (
    <div className="detail">
      <ProductImage product={product} />
      <div>
        <h2>{product.name}</h2>
        <p className="muted">{product.category}</p>
        <p>{product.description}</p>
        <p className="price">{money(product.price)}</p>
        <p>{product.stock} in stock</p>
        <button disabled={product.stock === 0} onClick={handleAdd}>Add to cart</button>
        {added && <p className="success">Added to cart.</p>}
      </div>
    </div>
  )
}
