import { useEffect, useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'

const MAX_ITEMS = 12
const CATEGORIES = ['furniture', 'home-decoration']

const SORT_OPTIONS = [
  { value: 'default', label: 'Featured' },
  { value: 'price-desc', label: 'Price: High to low' },
  { value: 'price-asc', label: 'Price: Low to high' },
]

export default function Shop() {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading') // loading | ready | error
  const [sort, setSort] = useState('default')

  useEffect(() => {
    let cancelled = false

    async function fetchProducts() {
      setStatus('loading')
      try {
        const responses = await Promise.all(
          CATEGORIES.map((category) =>
            fetch(`https://dummyjson.com/products/category/${category}`).then((res) => {
              if (!res.ok) throw new Error('Bad response')
              return res.json()
            })
          )
        )
        const merged = responses.flatMap((data) => data.products || [])
        if (!cancelled) {
          setProducts(merged.slice(0, MAX_ITEMS))
          setStatus('ready')
        }
      } catch (err) {
        if (!cancelled) setStatus('error')
      }
    }

    fetchProducts()
    return () => {
      cancelled = true
    }
  }, [])

  const sortedProducts = useMemo(() => {
    const list = [...products]
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    return list
  }, [products, sort])

  return (
    <div className="container">
      <div className="shop-header">
        <div>
          <h1>Shop floor</h1>
          <p>
            {status === 'ready'
              ? `${sortedProducts.length} pieces on the floor`
              : 'Loading manifest…'}
          </p>
        </div>

        {status === 'ready' && (
          <div className="sort-control">
            <span>Sort</span>
            <div className="sort-control__group">
              {SORT_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  className={sort === option.value ? 'is-active' : ''}
                  onClick={() => setSort(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {status === 'loading' && <p className="state-note">Pulling inventory from the warehouse feed…</p>}
      {status === 'error' && (
        <p className="state-note">Couldn't reach the inventory feed. Refresh to try again.</p>
      )}

      {status === 'ready' && (
        <div className="grid">
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
