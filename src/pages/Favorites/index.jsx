import { useContext, useEffect, useState } from "react"
import "./index.css"
import { FavoritesContext } from "../../context/favoritesContext"
import Loading from "../../components/Loading"
import { collection,getDocs } from "firebase/firestore"
import { db } from "../../firebase"

function Favorites (){

    const {favorites} = useContext(FavoritesContext)
    const [productsFavorites,setProductsFavorites] = useState([])
    const [products,setProducts] = useState([])

    const getProducts = async () =>{
        const snapshot = await getDocs(collection(db,"products"))
        setProducts(snapshot.docs.map(doc => ({id:doc.id,...doc.data()})))
    }

    useEffect(()=>{
        getProducts()
    },[])

    useEffect(()=>{
        const filteredProducts = products.filter(product => {
            return favorites.some(favorite => favorite.id === product.id)
        })
        setProductsFavorites(filteredProducts)
    },[products])

    if(products.length === 0) return <Loading/>
    if(productsFavorites.length === 0) return <div>no hay productos en favoritos</div>

    return (
        <div>
            {productsFavorites.map(product => <div key={product.id}>{product.title}</div>)}
        </div>
    )
}

export default Favorites