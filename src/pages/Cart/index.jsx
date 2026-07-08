import "./index.css"
import { useContext } from "react"
import { Link } from "react-router-dom"
import { CartContext } from "../../context/cartContext"
import { useState,useEffect } from "react"
import { getDocs,collection } from "firebase/firestore"
import Loading from "../../components/Loading"
import { db } from '../../firebase.js'

function Cart() {
  // Adaptá estos valores a tu contexto real
  const { cart } = useContext(CartContext)
  const [products,setProducts] = useState([])
  const [totalPrice, setTotalPrice] = useState(0)
  const [cartWithDetails, setCartWithDetails] = useState([])

  const getProducts = async () =>{

        const snapshot = await getDocs(collection(db,"products"))
        setProducts(snapshot.docs.map(doc => ({id:doc.id,...doc.data()})))
    }

  useEffect(()=>{
        getProducts()
  },[])

  
  useEffect(()=>{
    if(cart.length !== 0){
        const cartComplete = cart.map(item => {
        const product = products.find(p => p.id === item.id)
        return {
            ...item,
            title: product?.title,
            price: product?.price,
        }
        })
        setCartWithDetails(cartComplete)
        const total = cartComplete.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0)
        setTotalPrice(total)
    }
  },[products,cart])

  useEffect(()=>{
    console.log("cart")
    console.log(cart)
  },[cart])

  useEffect(()=>{
    console.log("products")
    console.log(products)
  },[products])

  useEffect(()=>{
    console.log("cartWithDetails")
    console.log(cartWithDetails)
  },[cartWithDetails])

  if(products.length === 0) return <Loading/>


  

  if (cartWithDetails.length === 0) {
    return (
      <div className="cart">
        <div className="cart__empty">
          <CartBigIcon />
          <h2 className="cart__empty-title">Tu carrito está vacío</h2>
          <p className="cart__empty-text">
            Agregá productos para verlos acá.
          </p>
          <Link to="/" className="cart__empty-btn">
            <ArrowLeftIcon />
            Seguir comprando
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="cart">
      <div className="cart__header">
        <h1 className="cart__heading">Mi carrito</h1>
        <span className="cart__count">
          {cartWithDetails.length} {cartWithDetails.length === 1 ? "producto" : "productos"}
        </span>
      </div>

      <div className="cart__layout">
        {/* Items */}
        <div className="cart__items">
          {cartWithDetails.map((item) => (
            <div className="cart__item" key={item.id}>
              <div className="cart__item-image">
                <CarPlaceholder />
              </div>

              <div className="cart__item-body">
                <div className="cart__item-top">
                  <div>
                    <h3 className="cart__item-title">{item.title}</h3>
                    <p className="cart__item-unit-price">
                      {item.price.toLocaleString("es-AR")} <span>ARS</span>
                    </p>
                  </div>
                  <button
                    className="cart__item-remove"
                    aria-label="Eliminar producto"
                  >
                    <TrashIcon />
                  </button>
                </div>

                <div className="cart__item-bottom">
                  <div className="cart__qty">
                    <button
                      className="cart__qty-btn"
                      disabled={item.quantity <= 1}
                      aria-label="Reducir cantidad"
                    >
                      <MinusIcon />
                    </button>
                    <span className="cart__qty-value">{item.quantity}</span>
                    <button
                      className="cart__qty-btn"
                      aria-label="Aumentar cantidad"
                    >
                      <PlusIcon />
                    </button>
                  </div>

                  <span className="cart__item-subtotal">
                    {(item.price * item.quantity).toLocaleString("es-AR")}{" "}
                    <span>ARS</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Resumen */}
        <aside className="cart__summary">
          <h2 className="cart__summary-title">Resumen del pedido</h2>

          <div className="cart__summary-rows">
            <div className="cart__summary-row">
              <span>Subtotal</span>
              <span>{totalPrice.toLocaleString("es-AR")} ARS</span>
            </div>
            <div className="cart__summary-row">
              <span>Envío</span>
              <span className="cart__summary-tbd">A calcular</span>
            </div>
          </div>

          <hr className="cart__divider" />

          <div className="cart__summary-row cart__summary-row--total">
            <span>Total</span>
            <span>{totalPrice.toLocaleString("es-AR")} ARS</span>
          </div>

          <button className="cart__checkout-btn">
            Finalizar compra
          </button>

          <Link to="/" className="cart__continue">
            <ArrowLeftIcon />
            Seguir comprando
          </Link>
        </aside>
      </div>
    </div>
  )
}

/* ── Icons ─────────────────────────────────────────── */

function CarPlaceholder() {
  return (
    <svg width="44" height="44" viewBox="0 0 24 24" fill="none"
      stroke="#b0afa8" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <path d="M5 17H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2" />
      <rect x="5" y="13" width="14" height="8" rx="2" />
      <path d="M5 7l1.5-4h11L19 7" />
      <circle cx="7.5" cy="17.5" r="1.5" />
      <circle cx="16.5" cy="17.5" r="1.5" />
    </svg>
  )
}

function CartBigIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none"
      stroke="#b0afa8" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  )
}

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

function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  )
}

function MinusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  )
}

export default Cart