import "./index.css"
import { Link } from "react-router-dom"
import { useContext} from "react"
import { CartContext } from "../../context/cartContext"
import { FavoritesContext } from "../../context/favoritesContext"

function ProductCard({id, title, description, price, stock, onViewDetail }) {

  const {setCart,onAddToCart} = useContext(CartContext)
  const {onAddToFavorites} = useContext(FavoritesContext)


  return (
    <article className="product-card">
      <div className="product-card__image">
        <CarPlaceholder />
        <button className="product-card__fav" onClick={() => onAddToFavorites(id)} aria-label="Agregar a favoritos">
          <HeartIcon />
        </button>
      </div>

      <div className="product-card__body">
        <h3 className="product-card__title">{title}</h3>
        <p className="product-card__description">{description}</p>
        <p className="product-card__price">{price} <span>ARS</span></p>
      </div>

      {/* Footer */}
      <div className="product-card__footer">
        <span className="product-card__stock">
          {stock}
        </span>
        <div className="product-card__actions">
          <Link to={`/product-details/${id}`} className="product-card__btn product-card__btn--detail">
            <EyeIcon />
          </Link>
          <button className={`product-card__btn`} onClick={() => onAddToCart(id,1)} aria-label="Agregar al carrito">
            <CartIcon />
          </button>
        </div>
      </div>

    </article>
  )
}

function CarPlaceholder() {
  return (
    <svg width="52" height="52" viewBox="0 0 24 24" fill="none"
      stroke="#2a2a2a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <path d="M5 17H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2" />
      <rect x="5" y="13" width="14" height="8" rx="2" />
      <path d="M5 7l1.5-4h11L19 7" />
      <circle cx="7.5" cy="17.5" r="1.5" />
      <circle cx="16.5" cy="17.5" r="1.5" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}

function EyeIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  )
}

export default ProductCard
