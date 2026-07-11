import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  const [heroImage, setHeroImage] = useState(null)

  useEffect(() => {
    let cancelled = false
    fetch('https://dummyjson.com/products/category/furniture?limit=1')
      .then((res) => res.json())
      .then((data) => {
        const product = data.products?.[0]
        if (!cancelled && product) {
          // Prefer a larger gallery image over the small thumbnail
          setHeroImage(product.images?.[0] || product.thumbnail)
        }
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <>
      <section className="hero">
        <div>
          <span className="hero__eyebrow">📦 New Arrivals 2026</span>
          <h1 className="hero__title">
            Discover pieces built <em>to last a lifetime</em>
          </h1>
          <p className="hero__sub">
            CRATE curates furniture and home essentials worth keeping — quality
            materials, fair prices, and checkout that never makes you wait.
          </p>
          <div className="hero__actions">
            <Link to="/shop" className="btn btn--accent">
              Shop now
            </Link>
            <Link to="/cart" className="btn btn--outline">
              View cart
            </Link>
          </div>

          <div className="hero__stats">
            <div>
              <strong>500+</strong>
              <span>Pieces curated</span>
            </div>
            <div>
              <strong>12K+</strong>
              <span>Orders shipped</span>
            </div>
            <div>
              <strong>98%</strong>
              <span>Happy customers</span>
            </div>
          </div>
        </div>

        <div className="hero__art">
          {heroImage ? (
            <img src={heroImage} alt="Featured furniture piece" className="hero__art-img" />
          ) : (
            <div className="hero__art-placeholder" />
          )}
          <div className="hero__art-chip">
            <strong>4.8 ★</strong>
            <span>Avg. rating</span>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Why shop with CRATE</h2>
        <div className="features__grid">
          <div className="feature-card">
            <span className="feature-card__icon">🚚</span>
            <h3>Free shipping</h3>
            <p>Free on every order over $500 — otherwise a flat $12 fee, shown before you check out.</p>
          </div>
          <div className="feature-card">
            <span className="feature-card__icon">👤</span>
            <h3>Guest checkout</h3>
            <p>No account to create. Log in as a guest and you're straight through to checkout.</p>
          </div>
          <div className="feature-card">
            <span className="feature-card__icon">💾</span>
            <h3>Cart that remembers</h3>
            <p>Your cart is saved on this device, so refreshing the page never loses your picks.</p>
          </div>
          <div className="feature-card">
            <span className="feature-card__icon">🪵</span>
            <h3>Curated stock</h3>
            <p>A short, hand-picked list of furniture and decor — not a wall of everything.</p>
          </div>
        </div>
      </section>
    </>
  )
}
