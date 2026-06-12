import { Link } from 'react-router-dom'
import './Header.css'

function Header({ onMenuClick }) {
  return (
    <header className="header">
      <div className="header__left">
        <button className="header__menu-btn" onClick={onMenuClick} aria-label="Abrir menú">
          <span /><span /><span />
        </button>
        <Link to="/" className="header__logo">
          🛒 <span>0192601-Giuseppe Carleo Villa</span>
        </Link>
      </div>

      <div className="header__right">
        <span className="header__badge">API Platzi</span>
      </div>
    </header>
  )
}

export default Header
