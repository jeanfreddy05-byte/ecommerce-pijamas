import { useEffect } from 'react';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import WhatsAppButton from '../WhatsAppButton/WhatsAppButton';
import './PrivacyPolicy.css';

const PrivacyPolicy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <Navbar />
            <div className="policy-page">
                <p className="policy-slogan">¡Al final de día una linda y merecida pijama!</p>
                <h1 className="policy-title">Política de privacidad</h1>
                <div className="policy-content">
                    <p>
                        En Pijamas Kessia le solicitamos información a nuestros clientes para mejorar la experiencia y la comunicación sobre nuestros productos, servicios y ofertas. Recogemos datos relevantes como: nombre, correo electrónico y dirección, información que nos brindas cuando realizas un pedido. Por su seguridad, la información sobre tus medios de pagos permanece privada entre tú y nuestro proveedor del sistema de pagos electrónicos.
                    </p>
                </div>
            </div>
            <Footer />
            <WhatsAppButton />
        </>
    )
}

export default PrivacyPolicy

