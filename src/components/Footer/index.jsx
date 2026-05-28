import {FaGoogle, FaTwitter, FaInstagram, FaYoutube} from 'react-icons/fa'
import './index.css'

const Footer = () => (
  <footer className="footer-container">
    <div className="footer-social-icons">
      <button type="button" className="social-icon-btn" aria-label="Google">
        <FaGoogle />
      </button>
      <button type="button" className="social-icon-btn" aria-label="Twitter">
        <FaTwitter />
      </button>
      <button type="button" className="social-icon-btn" aria-label="Instagram">
        <FaInstagram />
      </button>
      <button type="button" className="social-icon-btn" aria-label="Youtube">
        <FaYoutube />
      </button>
    </div>
    <p className="footer-text">Contact us</p>
  </footer>
)

export default Footer
