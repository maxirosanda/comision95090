import "./index.css"
import { useNavigate,useLocation } from "react-router-dom"

function Navbar({ favoritesCount = 0, cartCount = 0 }) {

  const navigate = useNavigate()
  const location = useLocation()

  const goBack = () => {
    navigate('/')
  }

  return (
    <nav className="navbar">
      <div className="navbar__group-logo">
        {location.pathname !== '/'? <button className="button_back-icon" onClick={goBack}><BackIcon/></button> : null}
        <a href="/" className="navbar__logo">
            <div className="navbar__logo-icon">
            <Logo/>
            </div>
            <div className="navbar__logo-text">
            <span className="navbar__logo-name">VeloMart</span>
            <span className="navbar__logo-sub">Autos &amp; Motos</span>
            </div>
        </a>
      </div>

      <div className="navbar__actions">

        {/* Favoritos */}
        <button className="navbar__btn">
          <HeartIcon />
        </button>

        {/* Compras realizadas */}
        <button className="navbar__btn">
          <ReceiptIcon />
        </button>

        <div className="navbar__divider"/>
        <button className="navbar__btn">
          <CartIcon />
        </button>

      </div>
    </nav>
  )
}

function Logo (){
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <circle cx="12" cy="12" r="9" />
            <line x1="12" y1="3" x2="12" y2="6" />
            <line x1="12" y1="18" x2="12" y2="21" />
            <line x1="3" y1="12" x2="6" y2="12" />
            <line x1="18" y1="12" x2="21" y2="12" />
          </svg>
    )
}

function BackIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none"
      stroke="#b0afa8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <polyline points="13 8 9 12 13 16" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}

function ReceiptIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16l4-2 4 2 4-2 4 2V8z" />
      <line x1="9" y1="9" x2="15" y2="9" />
      <line x1="9" y1="13" x2="12" y2="13" />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  )
}

export default Navbar