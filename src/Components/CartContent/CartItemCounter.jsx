import { Context } from '../../Context/Context' 
import { useContext } from 'react'
import './CartItemCounter.css'

const CartItemCounter = ({product}) => {
    const {cart, setCart, buyProduct} = useContext(Context)
  
  const decrease = () => {
    const productrepeat = cart.find((item) => item.id === product.id)    
    
    productrepeat.quantity !==1 &&   
    setCart(cart.map((item) => (item.id === product.id ? {...product, quantity: productrepeat.quantity - 1} : item))  )

  }
  
    return (
    <div className="counter-container">
        <button className='counter-button' onClick={decrease}>
            -
        </button>
        <span className="counter-quantity">{product.quantity}</span>
        <button className='counter-button' onClick={() => buyProduct(product)}>
            +
        </button>
    </div>
  )
}

export default CartItemCounter
