import { createContext, useCallback, useState } from "react";

export const FavoritesContext = createContext()

export function FavoritesProvider({children}){
    const [favorites,setFavorites] = useState([])

    const onAddToFavorites = useCallback( (id) => {

        const productExist = favorites.some(product => product.id === id)

        if(productExist){
            return
        }

        setFavorites([...favorites,{id}])

    },[favorites])

    return (
        <FavoritesContext.Provider value={{favorites,onAddToFavorites}}>
            {children}
        </FavoritesContext.Provider>
    )


}