import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import WhatsAppButton from '../WhatsAppButton/WhatsAppButton';
import './Mayorista.css';

const Mayorista = () => {
    return (
        <>
            <Navbar />
            <div className="mayorista-container">
                <div className="mayorista-header">
                    <h1>¡MAYORISTA!</h1>
                    <p className="mayorista-subtitle">Beneficios para emprendedoras:</p>
                </div>

                <div className="mayorista-content">
                    <section className="benefits-section">
                        <p className="section-intro">
                            A continuación encontrarás beneficios de ser parte de nuestro equipo de mayoristas
                        </p>
                        
                        <div className="benefits-list">
                            <div className="benefit-item">
                                <div className="benefit-number">1</div>
                                <div className="benefit-text">
                                    Puedes iniciar con un pedido mínimo de 6 unidades, logrando una utilidad como vendedora Chiquitas de 20% y por compras superiores a 12 unidades recibes una utilidad de 25% sobre tus ventas.
                                </div>
                            </div>
                            
                            <div className="benefit-item">
                                <div className="benefit-number">2</div>
                                <div className="benefit-text">
                                    Puedes llevar tu pedido completamente surtido en referencias, tallas y colores.
                                </div>
                            </div>
                            
                            <div className="benefit-item">
                                <div className="benefit-number">3</div>
                                <div className="benefit-text">
                                    Puedes hacer uso de nuestras fotos y videos de la marca para ofrecer a tus clientes en tus canales de ventas, con la única recomendación de no ser editadas para efectos de conservar la identidad de la marca.
                                </div>
                            </div>
                            
                            <div className="benefit-item">
                                <div className="benefit-number">4</div>
                                <div className="benefit-text">
                                    El empaque no será preocupación para ti porque tus productos irán con una bolsa super linda que dejará encantada a tus clientes desde el primer momento de entrega.
                                </div>
                            </div>
                        </div>
                        
                        <p className="motivational-text">¡Emprender siempre será increíble!</p>
                    </section>

                    <section className="policies-section">
                        <h2>Políticas Para Emprendedoras</h2>
                        <p className="section-intro">
                            A continuación encontrarás puntos importantes a tener en cuenta cómo Chiquita Emprendedora:
                        </p>
                        
                        <div className="policies-list">
                            <div className="policy-item">
                                <div className="policy-number">1</div>
                                <div className="policy-text">
                                    Como aliada mayorista asumes el costo del envío de acuerdo al destino y peso de tu paquete, el cual será cancelado al recibir (contraentrega).
                                </div>
                            </div>
                            
                            <div className="policy-item">
                                <div className="policy-number">2</div>
                                <div className="policy-text">
                                    Tu pedido será despachado en el transcurso de 24 horas, una vez realices tu pago.
                                </div>
                            </div>
                            
                            <div className="policy-item">
                                <div className="policy-number">3</div>
                                <div className="policy-text">
                                    Chiquitas se hace responsable por defectos en las prendas ocasionadas en el proceso de producción y en ningún momento por la manipulación o uso inadecuado en por parte de los clientes.
                                </div>
                            </div>
                            
                            <div className="policy-item">
                                <div className="policy-number">4</div>
                                <div className="policy-text">
                                    El tiempo de entrega es sujeto y establecido directamente por la transportadora
                                </div>
                            </div>
                            
                            <div className="policy-item">
                                <div className="policy-number">5</div>
                                <div className="policy-text">
                                    Los envíos son realizados con la transportadora que tenga cobertura con el destino, manejamos envíos con transportadoras como ENVIA, Interrapidisimo, Servientrega.
                                </div>
                            </div>
                            
                            <div className="policy-item">
                                <div className="policy-number">6</div>
                                <div className="policy-text">
                                    El soporte de la página, dudas e inquietudes puedes canalizarlas a través del Whatsapp o celular 3162819972. (para pedidos, ayuda y soporte WEB) o correo electrónico gerenciachiquitas@gmail.com
                                </div>
                            </div>
                        </div>
                    </section>

                    <div className="mayorista-cta">
                        <h3>¿Lista para emprender?</h3>
                        <p>Contáctanos y comienza tu negocio con nosotros</p>
                        <a 
                            href="https://wa.me/573162819972" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="contact-whatsapp-btn"
                        >
                            Contactar por WhatsApp
                        </a>
                    </div>
                </div>
            </div>
            <Footer />
            <WhatsAppButton />
        </>
    );
};

export default Mayorista;

