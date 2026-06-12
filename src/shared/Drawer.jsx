import { NavLink } from 'react-router-dom'
import './Drawer.css'

const navItems = [
  { to: '/productos', label: 'Productos', icon: '📦' },
  { to: '/usuarios', label: 'Usuarios', icon: '👥' },
]

function Drawer({ open, onClose }) {
  return (
    <aside className={`drawer ${open ? 'drawer--open' : ''}`}>
      <div className="drawer__header">
        <span className="drawer__title">Menú</span>
        <button className="drawer__close" onClick={onClose}>✕</button>
      </div>

      <nav className="drawer__nav">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onClose}
            className={({ isActive }) =>
              `drawer__link ${isActive ? 'drawer__link--active' : ''}`
            }
          >
            <span className="drawer__icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Drawer
