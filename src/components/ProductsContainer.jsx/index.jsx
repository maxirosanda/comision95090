import './index.css'
import products from '../../jsons/products.json'
import ProductCard from '../ProductCard.jsx'
import { useContext, useEffect } from 'react'
import { CartContext } from '../../context/cartContext.jsx'
import { FavoritesContext } from '../../context/favoritesContext.jsx'


function ProductsContainer(){

    const {cart,counterCart} = useContext(CartContext)
    const {favorites} = useContext(FavoritesContext)

    useEffect(()=>{
        console.log(counterCart)
        console.log(cart)
    },[cart])

        useEffect(()=>{
        console.log("favoritos")
        console.log(favorites)
    },[favorites])



    return (
        <section className='product-container'>
            {products.map(({id, title, description, price, stock}) => {
                
                return <ProductCard key={id} id={id} title={title} description={description} price={price} stock={stock} />
            })}

        </section>
    )
}

export default ProductsContainer