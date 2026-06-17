import './index.css'
import products from '../../jsons/products.json'
import ProductCard from '../ProductCard.jsx'


function ProductsContainer(){

    return (
        <section className='product-container'>
            {products.map(({id, title, description, price, stock}) => {
                
                return ProductCard({id, title, description, price, stock})
            })}

        </section>
    )
}

export default ProductsContainer