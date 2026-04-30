import { useEffect } from 'react';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import WhatsAppButton from '../WhatsAppButton/WhatsAppButton';
import './TermsOfService.css';

const TermsOfService = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <Navbar />
            <div className="policy-page">
                <p className="policy-slogan">¡Al final de día una linda y merecida pijama!</p>
                <h1 className="policy-title">Términos del servicio</h1>
                <div className="policy-content">
                    <p>
                        Gracias por visitar la página web de pijamas kessia y revisar los términos y condiciones de uso.
                    </p>
                    <p>
                        El usuario del website pijamas kessia al ingresar o utilizar los servicios ofrecidos en este portal, acepta expresamente los Términos y Condiciones de Uso.
                    </p>
                    <p>
                        La informacion de este sitio, sus componentes, enlaces y cualquier otro contenido del mismo no sera copiado. Bajo ninguna circunstancia el contenido de este sitio podrá venderse, alquilarse, duplicarse, publicarse, comerciarse por cualquier medio, almacenarse, retransmitirse o de cualquier otra forma transferirse independientemente que sea de forma hornorosa o gratuita, sin contar con la previa y expresa autorización de Pijamas Kessia.
                    </p>
                    <p>
                        Pijamas Kessia actualiza constantemente el contenido del sitio web, pues las colecciones son muy variadas y es posible que el stock se acabe rápidamente para ofrecer los nuevos estilos y diseños. El precio de los productos está sujeto a cambios en cualquier momento sin previo aviso por parte de Pijamas Kessia quien tendrá plena potestad en hacerlo.
                    </p>
                    <p>
                        Por ninguna circunstancia Pijamas Kessia Ni sus relacionados serán responsables de ningún daño directo, indirecto, imprevisto, especial ni emergente que se provoque, ya sea por el uso o falta de capacidad para usar el sitio web de pijamas Kessia, incluidos de forma no exclusiva, los daños que aparezcan a raíz de su confianza en la información obtenida en el sitio web de pijamas kessia que ocasione errores, omisiones, interrupciones, eliminación o corrupción de archivos, virus, demoras en la operación o transmisión, o cualquier otro tipo de error en el funcionamiento. Aplican para este caso por ejemplo errores en digitación de información por parte del cliente, entre otros.
                    </p>
                    <p>
                        Para conseguir licencias o permisos de uso de contenido, fotografías, gráficos y cualquier otro contenido de pijamas kessia, por favor comuníquese vía correo electrónico a <a href="mailto:gerenciachiquitas@gmail.com" className="contact-link">gerenciachiquitas@gmail.com</a>
                    </p>
                     
                </div>
            </div>
            <Footer />
            <WhatsAppButton />
        </>
    )
}

export default TermsOfService

