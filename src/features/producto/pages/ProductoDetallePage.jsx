import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProductoById } from '../service/productoService.js'
import Loader from '../../../shared/Loader.jsx'
import './ProductoDetallePage.css'

function ProductoDetallePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [producto, setProducto] = useState(null)
  const [loading, setLoading] = useState(true)
  const [imgIndex, setImgIndex] = useState(0)

  useEffect(() => {
    getProductoById(id)
      .then(data => setProducto(data))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <Loader />
  if (!producto) return <div className="page-error">Producto no encontrado.</div>

  const imagenes = (producto.images || [])
    .map(img => img.replace(/["[\]]/g, ''))
    .filter(img => img.startsWith('http'))

  if (imagenes.length === 0) imagenes.push('https://placehold.co/600x400?text=Sin+imagen')

  return (
    <div className="detalle">
      <button className="detalle__back" onClick={() => navigate(-1)}>
        ← Volver
      </button>

      <div className="detalle__card">

        {/* GALERÍA */}
        <div className="detalle__gallery">
          {imagenes.length > 1 && (
            <div className="detalle__thumbnails">
              {imagenes.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`img-${i}`}
                  className={`detalle__thumb ${i === imgIndex ? 'detalle__thumb--active' : ''}`}
                  onClick={() => setImgIndex(i)}
                  onError={e => { e.target.src = 'https://placehold.co/80x80?text=X' }}
                />
              ))}
            </div>
          )}

          <div className="detalle__img-main">
            <img
              src={imagenes[imgIndex]}
              alt={producto.title}
              onError={e => { e.target.src = 'https://placehold.co/600x400?text=Sin+imagen' }}
            />
          </div>
        </div>

        {/* INFO */}
        <div className="detalle__info">
          <span className="detalle__status">Nuevo</span>

          <h1 className="detalle__title">{producto.title}</h1>

          <span className="detalle__category-badge">
            {producto.category?.name || 'Sin categoría'}
          </span>

          <div className="detalle__price-row">
            <span className="detalle__price-value">${producto.price}</span>
          </div>

          <p className="detalle__envio">Envío gratis</p>

          <div className="detalle__divider" />

          <div className="detalle__section">
            <h3 className="detalle__section-title">Acerca de este producto</h3>
            <p className="detalle__about">{producto.description}</p>
          </div>

          <div className="detalle__buttons">
            <button className="detalle__buy-btn">COMPRAR AHORA</button>
            <button className="detalle__cart-btn">AGREGAR AL CARRITO</button>
          </div>
        </div>
      </div>

      {/* DESCRIPCIÓN ABAJO */}
      <div className="detalle__desc-section">
        <h2 className="detalle__desc-title">Descripción</h2>
        <p className="detalle__desc-text">{producto.description}</p>
      </div>
    </div>
  )
}

export default ProductoDetallePage