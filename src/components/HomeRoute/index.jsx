import { useState, useEffect, useCallback } from 'react'
import { useNavigate, Link, useLocation } from 'react-router-dom'
import Cookies from 'js-cookie'
import Slider from 'react-slick'
import { PulseLoader } from 'react-spinners'
import endpoints from '../endpoints'

const SliderComponent = Slider.default || Slider

import TopRatedBookItem from '../TopRatedBookItem'
import SomethingWentWrongComponent from '../SomethingWentWrongComponent'
import Footer from '../Footer'
import { FiMenu, FiX } from 'react-icons/fi'
import '../HeaderComponent/index.css'


import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const HomeRoute = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [topRatedBooks, setTopRatedBooks] = useState([])
  const navigate = useNavigate()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { pathname } = useLocation()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', { replace: true })
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev)
  }

  const isHomeActive = pathname === '/'
  const isShelfActive = pathname === '/shelf'

  const getTopRatedBooks = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const url = endpoints.topRatedBooksApi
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
          authorName: book.author_name,
          coverPic: book.cover_pic,
          title: book.title,
        }))
        setTopRatedBooks(updatedBooks)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getTopRatedBooks()
  }, [getTopRatedBooks])

  const onClickFindBooks = () => {
    navigate('/shelf')
  }

  const renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <PulseLoader color="#f15a24" size={15} />
    </div>
  )

  const renderSuccessView = () => {
    const settings = {
      dots: false,
      infinite: false,
      speed: 500,
      slidesToShow: 4,
      slidesToScroll: 1,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    }

    return (
      <div className="slider-container">
        <SliderComponent {...settings}>
          {topRatedBooks.map(book => (
            <TopRatedBookItem key={book.id} bookDetails={book} />
          ))}
        </SliderComponent>
      </div>
    )
  }

  const renderFailureView = () => (
    <SomethingWentWrongComponent onClickRetry={getTopRatedBooks} />
  )

  const renderHomeContent = () => {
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
    <div className="home-route-container">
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
      <div className="home-content-section">
        <div className="home-banner">
          <h1 className="home-heading">Find Your Next Favorite Books?</h1>
          <p className="home-description">
            You are in the right place. Welcome to Book Hub, your primary source for top-rated books, bookshelf management, and
            curating your personalized reading journey. Discover works of absolute art, browse through
            refined lists, and track your reads effortlessly.
          </p>
          <button type="button" className="find-books-btn" onClick={onClickFindBooks}>
            Find Books
          </button>
        </div>
        <div className="top-rated-books-section">
          <div className="top-rated-header">
            <h2 className="top-rated-heading">Top Rated Books</h2>
            <button type="button" className="find-books-btn" onClick={onClickFindBooks}>
              Find Books
            </button>
          </div>
          {renderHomeContent()}
        </div>
      </div>
      <Footer />
    </div>
  )
}


export default HomeRoute
