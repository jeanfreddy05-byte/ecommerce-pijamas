import {useContext, useState, useEffect} from 'react'
import { Context } from '../../Context/Context'
import './Products.css'

const Products = ({ category = null, limit = null }) => {
    const [products, setProducts] = useState([])
    const [filteredProducts, setFilteredProducts] = useState([])
    const {buyProduct} = useContext(Context)

    useEffect(() => {
        fetch("/data.json")
        .then(response => response.json())
        .then(data => {
            setProducts(data)
            let filtered = data
            
            if (category) {
                filtered = data.filter(product => product.category === category)
            }
            
            if (limit) {
                filtered = filtered.slice(0, limit)
            }
            
            setFilteredProducts(filtered)
        })
    }, [category, limit])

    const formatPrice = (price) => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(price)
    }

    return (
        <div className="products-container">
            {filteredProducts.map(product => {
                return (
                    <div className="product-card" key={product.id}>
                        <div className="product-image-container">
                            <img src={product.image} alt={product.name} />
                            <button 
                                className="add-to-cart-btn" 
                                onClick={() => buyProduct(product)}
                            >
                                Añadir
                            </button>
                        </div>
                        <div className="product-info">
                            <h3>{product.name}</h3>
                            <p className="product-price">{formatPrice(product.price)}</p>
                        </div>
                    </div>
                )        
            })}
        </div>
    )
}

export default Products
