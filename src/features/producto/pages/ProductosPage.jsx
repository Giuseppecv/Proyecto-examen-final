import { useState, useEffect } from 'react'
import { getProductos } from '../service/productoService.js'
import ProductoCard from '../components/ProductoCard.jsx'
import Loader from '../../../shared/Loader.jsx'
import './ProductosPage.css'

function ProductosPage() {
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [busqueda, setBusqueda] = useState('')

  useEffect(() => {
    getProductos()
      .then(data => setProductos(data))
      .catch(() => setError('Error al cargar los productos.'))
      .finally(() => setLoading(false))
  }, [])

  const filtrados = productos.filter(p =>
    p.title.toLowerCase().includes(busqueda.toLowerCase())
  )

  if (loading) return <Loader />

  if (error) return (
    <div className="page-error">
      <p>⚠️ {error}</p>
    </div>
  )

  return (
    <div className="productos-page">
      <div className="productos-page__header">
        <h1 className="productos-page__title">📦 Productos</h1>
        <span className="productos-page__count">{filtrados.length} productos</span>
      </div>

      <input
        className="productos-page__search"
        type="text"
        placeholder="🔍 Buscar producto..."
        value={busqueda}
        onChange={e => setBusqueda(e.target.value)}
      />

      <div className="productos-page__grid">
        {filtrados.map(producto => (
          <ProductoCard key={producto.id} producto={producto} />
        ))}
      </div>
    </div>
  )
}

export default ProductosPage
