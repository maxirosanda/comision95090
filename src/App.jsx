import './App.css'
import Home from './pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ProductDetail from './pages/ProductDetails'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Favorites from './pages/Favorites'
import Cart from './pages/Cart'

function App() {

  return (
    <BrowserRouter>
        <Navbar/>
        <Routes>
           <Route path='/' element={<Home/>}/>
           <Route path='/favorites' element={<Favorites/>}/>
           <Route path='/cart' element={<Cart/>}/>
           <Route path='/product-details/:id' element={<ProductDetail/>}/>
        </Routes>
        <Footer/>
    </BrowserRouter>
  )
}

export default App
