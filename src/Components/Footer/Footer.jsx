import { Link } from 'react-router-dom';
import './Footer.css'

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h4>Enlaces</h4>
                    <ul>
                        <li><Link to="/policies/privacy-policy">Política de privacidad</Link></li>
                        <li><Link to="/policies/shipping-policy">Política de envío</Link></li>
                        <li><Link to="/policies/contact-information">Información de contacto</Link></li>
                        <li><Link to="/policies/terms-of-service">Términos del servicio</Link></li>
                        <li><Link to="/policies/refund-policy">Política de reembolso</Link></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>Síguenos</h4>
                    <div className="social-links">
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
                            Instagram
                        </a>
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">
                            Facebook
                        </a>
                        <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="social-link">
                            TikTok
                        </a>
                    </div>
                </div>
                <div className="footer-section">
                    <h4>Contacto</h4>
                    <p>¿Tienes preguntas?</p>
                    <p>Escríbenos por WhatsApp</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2026 Pijamas Kessia. Todos los derechos reservados.</p>
            </div>
        </footer>
    )
}

export default Footer

