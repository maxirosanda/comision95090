import { useContext, useEffect, useState } from "react"
import "./index.css"
import { FavoritesContext } from "../../context/favoritesContext"
import products from '../../jsons/products.json'

function Favorites (){
    const {favorites} = useContext(FavoritesContext)

    const [productsFavorites,setProductsFavorites] = useState([])

    useEffect(()=>{
        const filteredProducts = products.filter(product => {
            return favorites.some(favorite => favorite.id === product.id)
        })
        setProductsFavorites(filteredProducts)
    },[])

    useEffect(()=>{
        console.log(productsFavorites)
    },[productsFavorites])

    return (
        <div>
            {productsFavorites.map(product => <div key={productsFavorites.id}>{product.title}</div>)}
        </div>
    )
}

export default Favorites