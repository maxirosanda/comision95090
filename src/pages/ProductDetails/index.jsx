import { useParams } from "react-router-dom"
import { useContext, useEffect, useState } from "react"
import "./index.css"
import { CartContext } from "../../context/cartContext"
import { getDoc,doc } from "firebase/firestore"
import { db } from "../../firebase"
import Loading from "../../components/Loading"

function ProductDetail() {
  const { id } = useParams()
  const {onAddToCart} = useContext(CartContext)

  const [product, setProduct] = useState({
    title: "",
    description: "",
    price: 0,
    stock: 0,
  })


  const getProduct = async () =>{

        const docSnap = await getDoc(doc(db,"products",id))
        setProduct({
          id:docSnap.id,
          ...docSnap.data()
        })
  }

    useEffect(()=>{
        getProduct()
    },[])

    if(!product.title) return <Loading/>

  return (
    <div className="pd">

      <div className="pd__grid">
        <div className="pd__image-wrap">
          <CarPlaceholder />
          <button className="pd__fav">
            <HeartIcon />
          </button>
        </div>

        {/* Info */}
        <div className="pd__info">
          <div>
            <span className="pd__badge">
              <CheckIcon />
              {product.stock > 0 ? "En stock" : "Sin stock"}
            </span>
          </div>

          <h1 className="pd__title">{product.title}</h1>

          <p className="pd__desc">{product.description}</p>

          <hr className="pd__divider" />

          <div className="pd__price-row">
            <span className="pd__price">
              {product.price.toLocaleString("es-AR")}
            </span>
            <span className="pd__currency">ARS</span>
          </div>

          <div className="pd__stock-row">
            <span className={`pd__stock-dot ${product.stock === 0 ? "pd__stock-dot--empty" : ""}`} />
            <span>
              {product.stock > 0
                ? `${product.stock} unidades disponibles`
                : "Sin unidades disponibles"}
            </span>
          </div>

          <hr className="pd__divider" />

          <div className="pd__actions">
            <button
              className="pd__btn-cart"
              onClick={() => onAddToCart(id,1)}
            >
              <CartIcon />
              Agregar al carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Icons ─────────────────────────────────────────── */

function ArrowLeftIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  )
}

function CarPlaceholder() {
  return (
    <svg width="90" height="90" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" className="pd__placeholder-icon">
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

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  )
}

function ShareIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  )
}

export default ProductDetail
