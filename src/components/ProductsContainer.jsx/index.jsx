import './index.css'
import ProductCard from '../ProductCard.jsx'
import { useContext, useEffect,useState } from 'react'
import { CartContext } from '../../context/cartContext.jsx'
import { FavoritesContext } from '../../context/favoritesContext.jsx'
import { db } from '../../firebase.js'
import { collection, getDocs } from 'firebase/firestore'
import Loading from '../Loading/index.jsx'


function ProductsContainer(){

    const {onAddToCart} = useContext(CartContext)
    const {onAddToFavorites} = useContext(FavoritesContext)
    const [products,setProducts] = useState([])

    const getProducts = async () =>{

        const snapshot = await getDocs(collection(db,"products"))
        setProducts(snapshot.docs.map(doc => ({id:doc.id,...doc.data()})))
    }

    useEffect(()=>{
        getProducts()
    },[])

    if(products.length === 0) return <Loading/>


    return (
        <section className='product-container'>
            {products.map(({id, title, description, price, stock}) => {
                
                return <ProductCard key={id} onAddToCart={onAddToCart} onAddToFavorites={onAddToFavorites} id={id} title={title} description={description} price={price} stock={stock} />
            })}

        </section>
    )
}

export default ProductsContainer