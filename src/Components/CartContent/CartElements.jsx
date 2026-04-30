import {useContext} from 'react'
import { Context } from '../../Context/Context'
import CartItemCounter from './CartItemCounter'

const CartElements = () => {
    const {cart, setCart} = useContext(Context)

    const deleteProducts = (id) => {
        const foundId = cart.find((element) => element.id === id)
        
        const newCart = cart.filter((element) => {
               return element !== foundId
        })

        setCart(newCart)
         
    }
    
    const formatPrice = (price) => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(price)
    }

    return cart.map(product => {
        return (
            <div className='product-card-container' key={product.id}>
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <CartItemCounter product={product}/>
                <h4>{formatPrice(product.price * product.quantity)}</h4>
                <button className='card-delet-product' onClick={() => deleteProducts(product.id)}>
                  ❌  
                </button>
            </div>
        )
    })
}

export default CartElements
