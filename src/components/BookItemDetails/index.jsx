import {useState, useEffect, useCallback} from 'react'
import {useParams, useNavigate, Link, useLocation} from 'react-router-dom'
import Cookies from 'js-cookie'
import {PulseLoader} from 'react-spinners'
import {BsFillStarFill} from 'react-icons/bs'
import {FiMenu, FiX} from 'react-icons/fi'

import SomethingWentWrongComponent from '../SomethingWentWrongComponent'
import Footer from '../Footer'
import '../HeaderComponent/index.css'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const BookItemDetails = () => {
  const {id} = useParams()
  const navigate = useNavigate()
  const [bookData, setBookData] = useState(null)
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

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

  const getBookDetails = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/book-hub/books/${id}`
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
        const bookDetails = data.book_details
        const updatedBookData = {
          id: bookDetails.id,
          authorName: bookDetails.author_name,
          coverPic: bookDetails.cover_pic,
          aboutBook: bookDetails.about_book,
          rating: bookDetails.rating,
          readStatus: bookDetails.read_status,
          title: bookDetails.title,
          aboutAuthor: bookDetails.about_author,
        }
        setBookData(updatedBookData)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [id])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getBookDetails()
  }, [getBookDetails])

  const renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <PulseLoader color="#f15a24" size={15} />
    </div>
  )

  const renderSuccessView = () => {
    if (!bookData) return null
    const {coverPic, title, authorName, rating, readStatus, aboutBook, aboutAuthor} = bookData

    return (
      <div className="book-details-card">
        <div className="book-details-overview">
          <img src={coverPic} alt={title} className="book-details-cover" />
          <div className="book-details-info">
            <h1 className="details-title">{title}</h1>
            <p className="details-author">{authorName}</p>
            <div className="details-rating-container">
              <p className="details-rating-label">Avg Rating</p>
              <BsFillStarFill className="details-rating-star" />
              <p className="details-rating-value">{rating}</p>
            </div>
            <p className="details-status-label">
              Status: <span className="details-status-value">{readStatus}</span>
            </p>
          </div>
        </div>
        
        <div className="book-details-description-section">
          <h2 className="details-section-heading">About Book</h2>
          <p className="details-section-content">{aboutBook}</p>
        </div>
        
        <div className="divider" />
        
        <div className="book-details-description-section">
          <h2 className="details-section-heading">About Author</h2>
          <p className="details-section-content">{aboutAuthor}</p>
        </div>
      </div>
    )
  }

  const renderFailureView = () => (
    <SomethingWentWrongComponent onClickRetry={getBookDetails} />
  )

  const renderBookDetailsContent = () => {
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

  const onClickBack = () => {
    navigate(-1)
  }

  return (
    <div className="book-details-route-container">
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
      <div className="book-details-content-section">
        <button type="button" className="back-button" onClick={onClickBack}>
          &larr; Back
        </button>
        {renderBookDetailsContent()}
      </div>
      <Footer />
    </div>
  )
}

export default BookItemDetails
