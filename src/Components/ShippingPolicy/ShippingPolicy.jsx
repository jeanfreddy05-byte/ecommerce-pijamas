import { useEffect } from 'react';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import WhatsAppButton from '../WhatsAppButton/WhatsAppButton';
import './ShippingPolicy.css';

const ShippingPolicy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <Navbar />
            <div className="policy-page">
                <p className="policy-slogan">¡Al final de día una linda y merecida pijama!</p>
                <h1 className="policy-title">Política de envío</h1>
                <h2 className="policy-subtitle">Políticas de Envío</h2>
                <div className="policy-content">
                    <p>
                        Una vez aceptado el pago por parte de las entidades financieras elegidas, Pijamas Kessia toma 2 días hábiles para la selección de las prendas, empaque del producto y entrega al medio de transporte.
                    </p>
                    <p>
                        Los pedidos son seleccionados y empacados después de la aceptacion del pago. Puedes pagar con tarjeta de crédito/débito, transferencia bancaria o a través de entidades como Éxito, Baloto, Carulla, Surtimax o Efecty (requieren verificación del depósito).
                    </p>
                    <p>
                        Se enviará un número de guía al correo electrónico registrado cuando el pedido sea despachado.
                    </p>
                    <p>
                        pijamas kessia permite a los clientes pagar el costo de envío una vez recibido su pedido (contraentrega).
                    </p>
                </div>
            </div>
            <Footer />
            <WhatsAppButton />
        </>
    )
}

export default ShippingPolicy

