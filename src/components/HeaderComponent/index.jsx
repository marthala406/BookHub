import {useState} from 'react'
import {Link, useNavigate, useLocation} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FiMenu, FiX} from 'react-icons/fi'
import './index.css'

const HeaderComponent = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const {pathname} = useLocation()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', {replace: true})
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev)
  }

  const isHomeActive = pathname === '/'
  const isShelfActive = pathname === '/shelf'

  return (
    <header>
      <nav className="nav-header">
        <div className="nav-content">
          <Link to="/" className="logo-link">
            <img
              src="/img/bookhub_logo.png"
              alt="website logo"
              className="website-logo"
            />
          </Link>
          <ul className="nav-menu-desktop" style={{ listStyleType: 'none', display: 'flex', alignItems: 'center', gap: '20px', margin: 0, padding: 0 }}>
            <li>
              <Link to="/" className={`nav-link ${isHomeActive ? 'active' : ''}`}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/shelf" className={`nav-link ${isShelfActive ? 'active' : ''}`}>
                Bookshelves
              </Link>
            </li>
            <li>
              <button type="button" className="logout-button" onClick={onClickLogout}>
                Logout
              </button>
            </li>
          </ul>
          <button
            type="button"
            className="menu-icon-button"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile menu container */}
        <div className={`mobile-menu-container ${isMobileMenuOpen ? 'open' : ''}`}>
          <ul className="mobile-nav-links" style={{ listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '10px', margin: 0, padding: 0 }}>
            <li>
              <Link
                to="/"
                className={`nav-link ${isHomeActive ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/shelf"
                className={`nav-link ${isShelfActive ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Bookshelves
              </Link>
            </li>
            <li>
              <button
                type="button"
                className="logout-button mobile-logout-button"
                onClick={onClickLogout}
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}

export default HeaderComponent
