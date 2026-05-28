import './index.css'

const NoBooksComponent = ({searchText}) => (
  <div className="no-books-container">
    <img
      src="https://assets.ccbp.in/frontend/react-js/no-books-view.png"
      alt="no books"
      className="no-books-image"
    />
    <p className="no-books-heading">
      Your search for {searchText} did not find any matches.
    </p>
    <p className="no-books-description">
      Please try another search term or apply a different filter.
    </p>
  </div>
)

export default NoBooksComponent
