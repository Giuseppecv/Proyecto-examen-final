import { useState, useEffect } from 'react'
import { getUsuarios } from '../service/usuarioService.js'
import UsuarioCard from '../components/UsuarioCard.jsx'
import Loader from '../../../shared/Loader.jsx'
import './UsuariosPage.css'

function UsuariosPage() {
  const [usuarios, setUsuarios] = useState([])
  const [loading, setLoading] = useState(true)
  const [busqueda, setBusqueda] = useState('')

  useEffect(() => {
    getUsuarios()
      .then(data => setUsuarios(data))
      .finally(() => setLoading(false))
  }, [])

  const filtrados = usuarios.filter(u =>
    u.name.toLowerCase().includes(busqueda.toLowerCase()) ||
    u.email.toLowerCase().includes(busqueda.toLowerCase())
  )

  if (loading) return <Loader />

  return (
    <div className="usuarios-page">
      <div className="usuarios-page__header">
        <h1 className="usuarios-page__title">👥 Usuarios</h1>
        <span className="usuarios-page__count">{filtrados.length} usuarios</span>
      </div>

      <input
        className="usuarios-page__search"
        type="text"
        placeholder="🔍 Buscar por nombre o email..."
        value={busqueda}
        onChange={e => setBusqueda(e.target.value)}
      />

      <div className="usuarios-page__grid">
        {filtrados.map(usuario => (
          <UsuarioCard key={usuario.id} usuario={usuario} />
        ))}
      </div>
    </div>
  )
}

export default UsuariosPage
