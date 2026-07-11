import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function ProductView() {
  const { id } = useParams()
  const { addToCart } = useCart()

  const [product, setProduct] = useState(null)
  const [status, setStatus] = useState('loading')
  const [quantity, setQuantity] = useState(1)
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    let cancelled = false
    setStatus('loading')
    setProduct(null)
    setQuantity(1)

    async function fetchProduct() {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`)
        if (!res.ok) throw new Error('Not found')
        const data = await res.json()
        if (!cancelled) {
          setProduct(data)
          setStatus('ready')
        }
      } catch {
        if (!cancelled) setStatus('error')
      }
    }

    fetchProduct()
    return () => {
      cancelled = true
    }
  }, [id])

  function handleAddToCart() {
    addToCart(product, quantity)
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1600)
  }

  if (status === 'loading') {
    return <p className="state-note">Locating item {id} on the shelf…</p>
  }

  if (status === 'error' || !product) {
    return (
      <div className="container">
        <p className="state-note">
          Couldn't find that item. <Link to="/shop">Back to the shop floor →</Link>
        </p>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="product-view">
        <div className="product-view__gallery">
          <img src={product.thumbnail} alt={product.title} />
        </div>

        <div>
          <span className="product-view__tag">{product.category}</span>
          <h1 className="product-view__title">{product.title}</h1>
          <div className="product-view__price">${product.price}</div>
          <p className="product-view__desc">{product.description}</p>

          <div className="product-view__meta">
            <div>
              <span>Brand</span>
              {product.brand || '—'}
            </div>
            <div>
              <span>Stock</span>
              {product.stock} units
            </div>
            <div>
              <span>Rating</span>
              {product.rating} / 5
            </div>
            <div>
              <span>SKU</span>
              SKU-{String(product.id).padStart(5, '0')}
            </div>
          </div>

          <div className="product-view__actions">
            <div className="qty-picker">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)}>+</button>
            </div>
            <button className="btn btn--accent" onClick={handleAddToCart}>
              {justAdded ? 'Added ✓' : 'Add to cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
