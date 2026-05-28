import {Link, useNavigate} from 'react-router-dom'
import './index.css'

const PageNotFoundComponent = () => {
  const navigate = useNavigate()

  const onClickGoBack = () => {
    navigate('/')
  }

  return (
    <div className="not-found-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/page-not-found-img.png"
        alt="not found"
        className="not-found-image"
      />
      <h1 className="not-found-heading">Page Not Found</h1>
      <p className="not-found-description">
        we are sorry, the page you requested could not be found
      </p>
      <Link to="/">
        <button type="button" className="home-btn" onClick={onClickGoBack}>
          Go Back to Home
        </button>
      </Link>
    </div>
  )
}

export default PageNotFoundComponent


