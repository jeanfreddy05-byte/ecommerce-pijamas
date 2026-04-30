import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { Context } from '../../Context/Context'

const CartTotal = () => {
  const { cart } = useContext(Context)
  const navigate = useNavigate()

  const total = cart.reduce((acc, el) => acc + el.price * el.quantity, 0)

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price)
  }

  return (
    <div className='cartTotal'>
      <h3>Total a Pagar: {formatPrice(total)}</h3>
      {cart.length > 0 && (
        <button
          type="button"
          className="cart-pagar-btn"
          onClick={() => navigate('/checkout')}
        >
          Pagar
        </button>
      )}
    </div>
  )
}

export default CartTotal
