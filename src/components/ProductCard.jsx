import { useNavigate } from 'react-router-dom'

export default function ProductCard({ product }) {
  const navigate = useNavigate()

  return (
    <article
      className="crate-card"
      role="button"
      tabIndex={0}
      onClick={() => navigate(`/product/${product.id}`)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') navigate(`/product/${product.id}`)
      }}
    >
      <div className="crate-card__img-wrap">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </div>
      <div className="crate-card__body">
        <h3 className="crate-card__title">{product.title}</h3>
        <p className="crate-card__desc">{product.description}</p>
        <div className="crate-card__footer">
          <span className="crate-card__price">${product.price}</span>
          <span className="crate-card__stamp">
            {product.stock > 0 ? 'In stock' : 'Backordered'}
          </span>
        </div>
      </div>
    </article>
  )
}
