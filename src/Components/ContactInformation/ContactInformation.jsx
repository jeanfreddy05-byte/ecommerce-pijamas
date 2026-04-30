import { useEffect } from 'react';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import WhatsAppButton from '../WhatsAppButton/WhatsAppButton';
import './ContactInformation.css';

const ContactInformation = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <Navbar />
            <div className="policy-page">
                <p className="policy-slogan">¡Al final de día una linda y merecida pijama!</p>
                <h1 className="policy-title">Información de contacto</h1>
                <div className="policy-content">
                    <p>
                        Pijamas Kessia brinda únicamente dos medios para dar soporte frente a tus necesidades en el sitio web, una es nuestro correo electrónico : <a href="mailto:gerenciachiquitas@gmail.com" className="contact-link">gerenciachiquitas@gmail.com</a> La otra es escribirnos directamente a nuestro sistema de mensajes inbox en <a href="https://www.facebook.com/profile.php?id=100063570669502&mibextid=LQQJ4d" target="_blank" rel="noopener noreferrer" className="contact-link">https://www.facebook.com/profile.php?id=100063570669502&mibextid=LQQJ4d</a>
                    </p>
                </div>
            </div>
            <Footer />
            <WhatsAppButton />
        </>
    )
}

export default ContactInformation

