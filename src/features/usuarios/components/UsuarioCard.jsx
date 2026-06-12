import './UsuarioCard.css'

function UsuarioCard({ usuario }) {
  const avatar = usuario.avatar || 'https://placehold.co/80x80?text=U'

  return (
    <div className="usuario-card">
      <div className="usuario-card__header">
        <img
          src={avatar}
          alt={usuario.name}
          className="usuario-card__avatar"
          onError={e => { e.target.src = 'https://placehold.co/80x80?text=U' }}
        />
        <div className="usuario-card__role-badge">
          {usuario.role === 'admin' ? '👑 Admin' : '👤 User'}
        </div>
      </div>

      <div className="usuario-card__body">
        <h3 className="usuario-card__name">{usuario.name}</h3>
        <p className="usuario-card__email">✉️ {usuario.email}</p>
        <p className="usuario-card__id">ID: #{usuario.id}</p>
      </div>
    </div>
  )
}

export default UsuarioCard
