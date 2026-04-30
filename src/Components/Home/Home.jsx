import { Link } from 'react-router-dom';
import Banner from '../Banner/Banner';
import Navbar from '../Navbar/Navbar';
import CategorySection from '../CategorySection/CategorySection';
import Products from '../Products/Products';
import Testimonials from '../Testimonials/Testimonials';
import Footer from '../Footer/Footer';
import WhatsAppButton from '../WhatsAppButton/WhatsAppButton';
import './Home.css';

const Home = () => {
    const categories = [
        {
            title: 'NUEVA COLECCION',
            image: 'https://images.unsplash.com/photo-1601925260368-ae2f83d12e3a?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.1.0',
            link: '/category/coleccion-navidad'
        },
        {
            title: 'PIJAMAS EN SHORT',
            image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.1.0',
            link: '/category/pijamas-en-short'
        },
        {
            title: 'PIJAMAS EN PANTALON',
            image: 'https://images.unsplash.com/photo-1617137968427-85924c600a01?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.1.0',
            link: '/category/pijamas-en-pantalon'
        },
        {
            title: 'PANTUFLAS',
            image: 'https://images.unsplash.com/photo-1571945153237-4929e783af4a?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.1.0',
            link: '/category/pantuflas'
        }
    ]

    return (
        <>
            <Navbar/>
            <Banner/>
            <div className="home-content">
                <section className="categories-section">
                    <h2 className="section-title">¡Compra por categorías!</h2>
                    <div className="categories-grid">
                        {categories.map((category, index) => (
                            <CategorySection 
                                key={index}
                                title={category.title}
                                image={category.image}
                                link={category.link}
                            />
                        ))}
                    </div>
                </section>

                <section className="featured-products">
                    <h2 className="section-title">NUEVA COLECCION</h2>
                    <Products category="PIJAMAS ESTAMPADAS" limit={8} />
                </section>

                <section className="featured-products">
                    <h2 className="section-title">PIJAMA EN SHORT</h2>
                    <Products category="PIJAMAS UNICOLOR" limit={8} />
                </section>

                <section className="mayorista-section">
                    <div className="mayorista-banner">
                        <div className="mayorista-content">
                            <h2>¡MAYORISTA!</h2>
                            <p>¡Emprende a partir de 6 unidades!</p>
                            <p className="mayorista-description">
                                Únete a nuestro equipo de mayoristas y obtén beneficios exclusivos para emprendedoras. 
                                Utilidad del 20% con pedidos mínimos de 6 unidades y 25% con más de 12 unidades.
                            </p>
                            <Link to="/mayorista" className="mayorista-btn">
                                Conoce más
                            </Link>
                        </div>
                    </div>
                </section>

                <Testimonials />
            </div>
            <Footer />
            <WhatsAppButton />
        </>
    )    
}

export default Home
