import { createContext,useState,useCallback, useEffect } from "react";
import { db } from '../firebase'
import { doc, getDoc,getDocs, addDoc, collection, query, where, updateDoc, arrayUnion,limit} from 'firebase/firestore'

export const CartContext = createContext()

export const CartProvider = ({children}) => {

    const [cart,setCart] = useState([])
    const [counterCart, setCounterCart] = useState(0)

    const getCart = async () =>{
        const q = query(
            collection(db,"carts"),
            where("userId","==","1"),
            limit(1)
        )
        const snapshop = await getDocs(q)
        if(!snapshop.empty){
            setCart([...snapshop.docs[0].data().products])
        }
        setCart([])
    }
    useEffect(()=>{
       getCart()
    },[])

    const onAddToCart = useCallback(async (id,quantity) =>{

        const productExist = cart.some(product => product.id === id)

        setCounterCart(counterCart + quantity)
        if(productExist){
            const q = query(
                collection(db,"carts"),
                where("userId","==","1"),
                limit(1)
            )
            const snapshop = await getDocs(q)
            const cartRef = doc(db,"carts",snapshop.docs[0].id)
            const updateProducts = snapshop.docs[0].data().products.map((product)=>{
                if(product.id === id){
                    return {...product, quantity:product.quantity + quantity}
                }
                return product
            })
            await updateDoc(cartRef,{products:updateProducts})
            setCart(updateProducts)
            return
        }

        const q = query(
            collection(db,"carts"),
            where("userId","==","1"),
            limit(1)
        )
        const snapshop = await getDocs(q)
        if(snapshop.empty){
            const docRef = await addDoc(collection(db,"carts"),{
                userId:"1",
                products:[{id,quantity}]
            })
        setCart([...cart,{id,quantity}])
        return
        }

        const cartRef = doc(db,"carts",snapshop.docs[0].id)
        await updateDoc(cartRef,{
            products:arrayUnion({id,quantity})
        })
       setCart([...cart,{id,quantity}])

    },[cart,counterCart,db])

    /*const plusProductsCart = () =>{
        setCounterCart(counterCart + 1)
    }

    const subtractProductsCart = (value) => {
        setCounterCart(counterCart - 1)
    }*/


    return (
        <CartContext.Provider value={{cart,onAddToCart,counterCart}}>
            {children}
        </CartContext.Provider>
    )
}


