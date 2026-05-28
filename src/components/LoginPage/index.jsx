import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const LoginPage = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showSubmitError, setShowSubmitError] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const navigate = useNavigate()

  const jwtToken = Cookies.get('jwt_token')

  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />
  }

  const onSubmitSuccess = jwtTokenValue => {
    Cookies.set('jwt_token', jwtTokenValue, { expires: 30 })
    setShowSubmitError(false)
    navigate('/')
  }

  const onSubmitFailure = message => {
    setShowSubmitError(true)
    setErrorMsg(message)
  }

  const handleSubmit = async event => {
    event.preventDefault()

    const userDetails = {
      username,
      password,
    }

    const url = 'https://apis.ccbp.in/login'

    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch(url, options)
      const data = await response.json()

      if (response.ok === true) {
        onSubmitSuccess(data.jwt_token)
      } else {
        onSubmitFailure(data.error_msg)
      }
    } catch {
      onSubmitFailure('Something went wrong. Please try again.')
    }
  }

  return (
    <div className="login-container">
      <div className="login-image-section">
        <img
          src="/img/bookhub_illustration.png"
          alt="website login"
          className="login-image"
        />
      </div>

      <div className="login-form-section">
        <form className="login-form-card" onSubmit={handleSubmit}>
          <img
            src="/img/bookhub_logo.png"
            alt="login website logo"
            className="login-logo"
          />

          <div className="form-group">
            <label className="form-label" htmlFor="username">
              USERNAME
            </label>

            <input
              type="text"
              id="username"
              className="form-input"
              value={username}
              onChange={event => setUsername(event.target.value)}
              placeholder="Enter Username"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Password*
            </label>

            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              className="form-input"
              value={password}
              onChange={event => setPassword(event.target.value)}
              placeholder="Enter Password"
            />
          </div>

          <div className="show-password-container">
            <input
              type="checkbox"
              id="showPassword"
              className="show-password-checkbox"
              checked={showPassword}
              onChange={() => setShowPassword(prev => !prev)}
            />
            <label className="show-password-label" htmlFor="showPassword">
              Show Password
            </label>
          </div>

          <button type="submit" className="login-button">
            Login
          </button>

          {showSubmitError && <p className="error-message">{errorMsg}</p>}
        </form>
      </div>
    </div>
  )
}

export default LoginPage
