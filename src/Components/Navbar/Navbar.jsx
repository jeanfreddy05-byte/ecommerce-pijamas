import { Link } from 'react-router-dom'
import { useContext, useState, useEffect } from 'react'
import { Context } from '../../Context/Context'
import './Navbar.css'

const Navbar = () => {
    const { cart } = useContext(Context)
    const [showCategories, setShowCategories] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0)

    const categories = [
        'NUEVA COLECCION',
        'PIJAMAS EN SHORT',
        'PIJAMAS EN PANTALON',
        'PANTUFLAS',
    ]

    const closeMobileMenu = () => setMobileMenuOpen(false)

    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
        return () => { document.body.style.overflow = '' }
    }, [mobileMenuOpen])

    return (
        <>
            <div className="nav-container">
                <div className="promo-banner">
                    <p>¡Emprende a partir de 6 unidades!</p>
                    <p>¡Envío GRATIS! a partir de $250.000 aplica TC.</p>
                </div>
                <nav className="navbar">
                    <button 
                        className="hamburger-btn"
                        aria-label="Abrir menú"
                        onClick={() => setMobileMenuOpen(true)}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                    <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
                        <h1>Pijamas Kessia</h1>
                    </Link>
                    <div className="navbar-desktop">
                        <div 
                            className="categories-dropdown"
                            onMouseEnter={() => setShowCategories(true)}
                            onMouseLeave={() => setShowCategories(false)}
                        >
                            <button className="categories-btn">Categorías ▼</button>
                            {showCategories && (
                                <div className="categories-menu">
                                    {categories.map((cat, index) => (
                                        <Link 
                                            key={index} 
                                            to={`/category/${cat.toLowerCase().replace(/\s/g, '-')}`}
                                            className="category-link"
                                        >
                                            {cat}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                        <Link to="/mayorista" className="nav-link">Mayorista</Link>
                        <Link to="/contacto" className="nav-link">Contáctanos</Link>
                    </div>
                    <Link to="/cart" className="cart-link" onClick={closeMobileMenu}>
                        <span className="cart-icon">🛒</span>
                        {cartItemCount > 0 && (
                            <span className="cart-badge">{cartItemCount}</span>
                        )}
                    </Link>
                </nav>
            </div>

            {/* Mobile menu overlay */}
            <div 
                className={`mobile-menu-overlay ${mobileMenuOpen ? 'open' : ''}`}
                onClick={closeMobileMenu}
                aria-hidden="true"
            />
            <div className={`mobile-menu-drawer ${mobileMenuOpen ? 'open' : ''}`}>
                <button 
                    className="mobile-menu-close"
                    aria-label="Cerrar menú"
                    onClick={closeMobileMenu}
                >
                    ×
                </button>
                <div className="mobile-menu-content">
                    <Link to="/" className="mobile-menu-link" onClick={closeMobileMenu}>
                        Inicio
                    </Link>
                    <div className="mobile-menu-section">
                        <span className="mobile-menu-label">Categorías</span>
                        {categories.map((cat, index) => (
                            <Link 
                                key={index} 
                                to={`/category/${cat.toLowerCase().replace(/\s/g, '-')}`}
                                className="mobile-menu-link mobile-category-link"
                                onClick={closeMobileMenu}
                            >
                                {cat}
                            </Link>
                        ))}
                    </div>
                    <Link to="/mayorista" className="mobile-menu-link" onClick={closeMobileMenu}>
                        Mayorista
                    </Link>
                    <Link to="/contacto" className="mobile-menu-link" onClick={closeMobileMenu}>
                        Contáctanos
                    </Link>
                </div>
            </div>
        </>
    )
}

export default Navbar
