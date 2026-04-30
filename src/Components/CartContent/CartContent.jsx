import { useContext } from 'react'
import { Context } from '../../Context/Context'
import Navbar from '../Navbar/Navbar'
import CartElements from './CartElements'
import CartTotal from './CartTotal'
import './CartContent.css'

const CartContent = () => {
  const { cart } = useContext(Context)
  
  return (
    <>
      <Navbar/>
      <div className="cart-page-container">
        <h1 className="cart-page-title">Tu Carrito</h1>
        {cart.length > 0 ? (
          <>
            <div className="cart-items-wrapper">
              <CartElements/>
            </div>
            <CartTotal/>
          </>
        ) : (
          <div className="cart-empty-state">
            <h2 className='cart-message-center'>Tu carrito está vacío</h2>
            <p className="cart-empty-text">¿Tienes una cuenta? Inicia sesión para pagar más rápido.</p>
            <a href="/" className="continue-shopping-btn">Seguir comprando</a>
          </div>
        )}
      </div>
    </>
  )
}

export default CartContent
