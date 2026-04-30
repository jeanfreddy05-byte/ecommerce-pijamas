import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { Context } from '../../Context/Context'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import WhatsAppButton from '../WhatsAppButton/WhatsAppButton'
import './Checkout.css'

const Checkout = () => {
  const { cart } = useContext(Context)
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (cart.length === 0) {
      navigate('/cart')
    }
  }, [cart.length, navigate])

  const total = cart.reduce((acc, el) => acc + el.price * el.quantity, 0)
  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price)
  }

  if (cart.length === 0) {
    return null
  }

  return (
    <>
      <Navbar />
      <div className="checkout-page">
        <div className="checkout-content">
          <h1 className="checkout-title">Finalización de compra</h1>
          <p className="checkout-subtitle">Resumen de tu pedido</p>

          <div className="checkout-summary">
            <div className="checkout-items">
              {cart.map((item) => (
                <div key={item.id} className="checkout-item-row">
                  <span className="checkout-item-name">{item.name}</span>
                  <span className="checkout-item-qty">x{item.quantity}</span>
                  <span className="checkout-item-price">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="checkout-total-row">
              <strong>Total a pagar:</strong>
              <strong>{formatPrice(total)}</strong>
            </div>
          </div>

          <p className="checkout-contact-text">
            Para completar tu compra y coordinar el pago y envío, contáctanos por WhatsApp.
          </p>
          <div className="checkout-actions">
            <Link to="/cart" className="checkout-btn checkout-btn-secondary">Volver al carrito</Link>
            <a
              href={`https://wa.me/3204821654?text=${encodeURIComponent(
                `Hola, quiero finalizar mi compra. Resumen: ${cart.map(i => `${i.name} x${i.quantity}`).join(', ')}. Total: ${formatPrice(total)}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="checkout-btn checkout-btn-primary"
            >
              Continuar por WhatsApp
            </a>
          </div>
        </div>
      </div>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default Checkout
