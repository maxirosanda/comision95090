import { createContext, useState } from "react";

export const FavoritesContext = createContext()

export function FavoritesProvider({children}){
    const [favorites,setFavorites] = useState([])

    const onAddToFavorites = (id) => {

        const productExist = favorites.some(product => product.id === id)

        if(productExist){
            return
        }

        setFavorites([...favorites,{id}])

    }

    return (
        <FavoritesContext.Provider value={{favorites,onAddToFavorites}}>
            {children}
        </FavoritesContext.Provider>
    )


}