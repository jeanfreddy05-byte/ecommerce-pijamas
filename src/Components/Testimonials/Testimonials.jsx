import { useState, useEffect } from 'react'
import './Testimonials.css'

// Testimonios por defecto
const defaultTestimonials = [
    {
        name: 'María González',
        text: 'Las pijamas son súper suaves y cómodas. La calidad es excelente y los diseños son hermosos. ¡Totalmente recomendado!',
        rating: 5
    },
    {
        name: 'Ana Martínez',
        text: 'Me encantó mi compra. El envío fue rápido y la pijama quedó perfecta. Definitivamente compraré más.',
        rating: 5
    },
    {
        name: 'Laura Rodríguez',
        text: 'Excelente atención al cliente y productos de muy buena calidad. Las pijamas son tal como se ven en las fotos.',
        rating: 5
    }
]

// Función para cargar testimonios desde localStorage
const loadTestimonials = () => {
    try {
        const savedTestimonials = localStorage.getItem('testimonials')
        if (savedTestimonials) {
            const parsed = JSON.parse(savedTestimonials)
            return parsed
        }
    } catch (error) {
        console.error('Error al cargar testimonios:', error)
    }
    return defaultTestimonials
}

const Testimonials = () => {

    // Función para guardar testimonios en localStorage
    const saveTestimonials = (testimonialsToSave) => {
        try {
            localStorage.setItem('testimonials', JSON.stringify(testimonialsToSave))
        } catch (error) {
            console.error('Error al guardar testimonios:', error)
        }
    }

    const [testimonials, setTestimonials] = useState(() => loadTestimonials())

    // Cargar testimonios al montar el componente
    useEffect(() => {
        const loaded = loadTestimonials()
        setTestimonials(loaded)
    }, [])

    const [isModalOpen, setIsModalOpen] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        text: '',
        rating: 5
    })

    const handleOpenModal = () => {
        setIsModalOpen(true)
    }

    const handleCloseModal = () => {
        setIsModalOpen(false)
        setFormData({
            name: '',
            text: '',
            rating: 5
        })
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleRatingClick = (rating) => {
        setFormData(prev => ({
            ...prev,
            rating: rating
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (formData.name.trim() && formData.text.trim()) {
            const newTestimonial = {
                name: formData.name.trim(),
                text: formData.text.trim(),
                rating: parseInt(formData.rating)
            }
            const updatedTestimonials = [...testimonials, newTestimonial]
            setTestimonials(updatedTestimonials)
            saveTestimonials(updatedTestimonials)
            handleCloseModal()
        }
    }

    return (
        <section className="testimonials-section">
            <h2 className="testimonials-title">⭐ Testimonios ⭐</h2>
            <div className="testimonials-container">
                {testimonials.map((testimonial, index) => (
                    <div key={index} className="testimonial-card">
                        <div className="testimonial-stars">
                            {'⭐'.repeat(testimonial.rating)}
                        </div>
                        <p className="testimonial-text">"{testimonial.text}"</p>
                        <p className="testimonial-author">- {testimonial.name}</p>
                    </div>
                ))}
            </div>
            <div className="testimonials-button-container">
                <button className="write-testimonial-btn" onClick={handleOpenModal}>
                    Escribir Testimonio
                </button>
            </div>

            {isModalOpen && (
                <div className="modal-overlay" onClick={handleCloseModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close-btn" onClick={handleCloseModal}>×</button>
                        <h3 className="modal-title">Escribe tu Testimonio</h3>
                        <form onSubmit={handleSubmit} className="testimonial-form">
                            <div className="form-group">
                                <label htmlFor="name">Nombre:</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="Tu nombre"
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="text">Testimonio:</label>
                                <textarea
                                    id="text"
                                    name="text"
                                    value={formData.text}
                                    onChange={handleInputChange}
                                    required
                                    rows="5"
                                    placeholder="Escribe tu experiencia..."
                                />
                            </div>
                            <div className="form-group">
                                <label>Calificación:</label>
                                <div className="rating-selector">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            className={`star-btn ${formData.rating >= star ? 'active' : ''}`}
                                            onClick={() => handleRatingClick(star)}
                                        >
                                            ⭐
                                        </button>
                                    ))}
                                    <span className="rating-text">{formData.rating} estrellas</span>
                                </div>
                            </div>
                            <div className="form-actions">
                                <button type="button" className="cancel-btn" onClick={handleCloseModal}>
                                    Cancelar
                                </button>
                                <button type="submit" className="submit-btn">
                                    Enviar Testimonio
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </section>
    )
}

export default Testimonials

