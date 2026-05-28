import './index.css'

const SomethingWentWrongComponent = ({onClickRetry}) => (
  <div className="failure-view-container">
    <img
      src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
      alt="failure view"
      className="failure-image"
    />
    <p className="failure-heading">Something went wrong. Please try again</p>
    <p className="failure-description">
      We are having some trouble processing your request. Please try again.
    </p>
    <button type="button" className="retry-button" onClick={onClickRetry}>
      Try Again
    </button>
  </div>
)

export default SomethingWentWrongComponent
