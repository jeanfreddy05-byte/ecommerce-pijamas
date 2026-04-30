import { Link } from 'react-router-dom'
import './CategorySection.css'

const CategorySection = ({ title, image, link }) => {
    return (
        <Link to={link} className="category-section">
            <div className="category-image-container">
                <img src={image} alt={title} />
                <div className="category-overlay">
                    <h3>{title}</h3>
                </div>
            </div>
        </Link>
    )
}

export default CategorySection

