import { useNavigate } from 'react-router-dom'
import './ProductoCard.css'

function ProductoCard({ producto }) {
  const navigate = useNavigate()

  const imagen = producto.images?.[0]?.replace(/["[\]]/g, '') || 'https://placehold.co/300x200?text=Sin+imagen'

  const handleClick = () => navigate(`/producto/${producto.id}`)

  return (
    <div className="producto-card" onClick={handleClick}>
      <div className="producto-card__img-wrap">
        <img
          src={imagen}
          alt={producto.title}
          className="producto-card__img"
          onError={e => { e.target.src = 'https://placehold.co/300x200?text=Sin+imagen' }}
        />
      </div>

      <div className="producto-card__body">
        <h3 className="producto-card__title">{producto.title}</h3>
        <p className="producto-card__desc">{producto.description}</p>
        <p className="producto-card__price">${producto.price}</p>
      </div>
    </div>
  )
}

export default ProductoCard