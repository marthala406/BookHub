import {useState, useEffect, useCallback} from 'react'
import {Link, useNavigate, useLocation} from 'react-router-dom'
import Cookies from 'js-cookie'
import {PulseLoader} from 'react-spinners'
import {BsSearch, BsFillStarFill} from 'react-icons/bs'
import {FiMenu, FiX} from 'react-icons/fi'

import NoBooksComponent from '../NoBooksComponent'
import SomethingWentWrongComponent from '../SomethingWentWrongComponent'
import Footer from '../Footer'
import '../HeaderComponent/index.css'
import './index.css'

const bookshelvesList = [
  {
    id: '22526c36-f080-47b9-ab0a-50e5a5c68b75',
    value: 'ALL',
    label: 'All',
  },
  {
    id: '379b3dbd-1a8c-4d11-ad9d-50e178a9d318',
    value: 'READ',
    label: 'Read',
  },
  {
    id: 'ec4b92b8-5574-472d-a774-c36ac58d9999',
    value: 'CURRENTLY_READING',
    label: 'Currently Reading',
  },
  {
    id: '0a120101-707a-4712-ae16-ad0744650c53',
    value: 'WANT_TO_READ',
    label: 'Want to Read',
  },
]

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const BookShelvesRoute = () => {
  const [activeShelf, setActiveShelf] = useState('ALL')
  const [searchInput, setSearchInput] = useState('')
  const [appliedSearch, setAppliedSearch] = useState('')
  const [booksList, setBooksList] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  
  const navigate = useNavigate()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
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

  const getBooks = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/book-hub/books?shelf=${activeShelf}&search=${appliedSearch}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(url, options)
      if (response.ok === true) {
        const data = await response.json()
        const updatedBooks = data.books.map(book => ({
          id: book.id,
          title: book.title,
          readStatus: book.read_status,
          rating: book.rating,
          authorName: book.author_name,
          coverPic: book.cover_pic,
        }))
        setBooksList(updatedBooks)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [activeShelf, appliedSearch])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getBooks()
  }, [getBooks])

  const handleSearchKeyPress = event => {
    if (event.key === 'Enter') {
      setAppliedSearch(searchInput)
    }
  }

  const handleSearchClick = () => {
    setAppliedSearch(searchInput)
  }

  const activeShelfLabel = bookshelvesList.find(shelf => shelf.value === activeShelf)?.label || 'All'

  const renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <PulseLoader color="#f15a24" size={15} />
    </div>
  )

  const renderSuccessView = () => {
    if (booksList.length === 0) {
      return <NoBooksComponent searchText={appliedSearch} />
    }

    return (
      <ul className="books-list-grid">
        {booksList.map(book => {
          const {id, title, readStatus, rating, authorName, coverPic} = book
          return (
            <li key={id}>
              <Link to={`/books/${id}`}>
                <div className="book-item-card" data-testid="bookItem">
                  <img src={coverPic} alt={title} className="book-item-cover" />
                  <div className="book-item-details">
                    <h1 className="book-title">{title}</h1>
                    <p className="book-author">{authorName}</p>
                    <div className="book-rating-container">
                      <p className="book-rating-label">Avg Rating</p>
                      <BsFillStarFill className="rating-star-icon" />
                      <p className="book-rating-value">{rating}</p>
                    </div>
                    <p className="book-status-label">
                      Status: <span className="book-status-value">{readStatus}</span>
                    </p>
                  </div>
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    )
  }

  const renderFailureView = () => (
    <SomethingWentWrongComponent onClickRetry={getBooks} />
  )

  const renderBooksContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoader()
      case apiStatusConstants.success:
        return renderSuccessView()
      case apiStatusConstants.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  return (
    <div className="bookshelves-route-container">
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
      
      {/* Horizontal scrolling shelf selector for mobile/tablets */}
      <div className="shelves-horizontal-scroll">
        {bookshelvesList.map(shelf => (
          <button
            key={shelf.id}
            type="button"
            className={`shelf-item-btn ${activeShelf === shelf.value ? 'active' : ''}`}
            onClick={() => setActiveShelf(shelf.value)}
          >
            {shelf.label}
          </button>
        ))}
      </div>

      <div className="bookshelves-content-section">
        {/* Left Sidebar - Desktop only */}
        <aside className="shelves-sidebar">
          <h2 className="sidebar-heading">Bookshelves</h2>
          <ul className="shelves-list">
            {bookshelvesList.map(shelf => (
              <li key={shelf.id}>
                <button
                  type="button"
                  className={`shelf-item-btn ${activeShelf === shelf.value ? 'active' : ''}`}
                  onClick={() => setActiveShelf(shelf.value)}
                >
                  {shelf.label}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Right Content Area - Books list and Search control */}
        <main className="books-main-area">
          <div className="books-header-control">
            <h1 className="shelf-title">{activeShelfLabel} Books</h1>
            <div className="search-input-container">
              <input
                type="search"
                className="search-input"
                placeholder="Search"
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
                onKeyDown={handleSearchKeyPress}
              />
              <button
                type="button"
                className="search-button"
                data-testid="searchButton"
                onClick={handleSearchClick}
                aria-label="Search"
              >
                <BsSearch />
              </button>
            </div>
          </div>
          
          {renderBooksContent()}
        </main>
      </div>
      <Footer />
    </div>
  )
}

export default BookShelvesRoute
