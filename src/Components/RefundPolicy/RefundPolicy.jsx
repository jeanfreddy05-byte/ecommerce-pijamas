import { useEffect } from 'react';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import WhatsAppButton from '../WhatsAppButton/WhatsAppButton';
import './RefundPolicy.css';

const RefundPolicy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <Navbar />
            <div className="policy-page">
                <p className="policy-slogan">¡Al final de día una linda y merecida pijama!</p>
                <h1 className="policy-title">Política de reembolso</h1>
                <div className="policy-content">
                    <p>
                        Los productos podran ser devueltos por inconsistencias, imperfecciones o defectos de fábrica. Las devoluciones por productos defectuosos no tienen costo.
                    </p>
                    <p>
                        La prenda tiene que conservar sus etiquetas y no presentar señales de uso o suciedad.
                    </p>
                    <p>
                        Para realizar una devolución, debes enviar un correo electrónico a <a href="mailto:gerenciachiquitas@gmail.com" className="contact-link">gerenciachiquitas@gmail.com</a> con el asunto "Devolución", describiendo los artículos y el motivo por el cual de la devolución.
                    </p>
                    <p>
                        Pijamas Kessia responderá con la dirección de devolución y cubrirá el costo del envío por correo certificado.
                    </p>
                    <p>
                        En el caso de que recibas la devolución no se cuente con el artículo exacto en stock, se emitirá un cupón por el valor de la mercancía.
                    </p>
                </div>
            </div>
            <Footer />
            <WhatsAppButton />
        </>
    )
}

export default RefundPolicy

