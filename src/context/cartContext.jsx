import { createContext,useState,useCallback } from "react";

export const CartContext = createContext()

export const CartProvider = ({children}) => {

    const [cart,setCart] = useState([])
    const [counterCart, setCounterCart] = useState(0)


    const onAddToCart = useCallback((id,quantity) =>{

        const productExist = cart.some(product => product.id === id)
        setCounterCart(counterCart + quantity)

        if(productExist){
            const productsCart = cart.map(product => {
                if(product.id === id){
                    return {
                        id:product.id,
                        quantity:product.quantity + quantity
                    }
                }

                return product
            })

            setCart(productsCart)
            return
        }

        setCart([...cart,{id,quantity}])

    },[])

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


