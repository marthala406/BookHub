import {Link} from 'react-router-dom'
import './index.css'

const TopRatedBookItem = ({bookDetails}) => {
  const {id, coverPic, title, authorName} = bookDetails

  return (
    <Link to={`/books/${id}`} style={{display: 'block', height: '100%'}}>
      <div className="top-rated-book-card">
        <img src={coverPic} alt={title} className="top-rated-cover-img" />
        <h1 className="top-rated-book-title">{title}</h1>
        <h2 className="top-rated-book-author">{authorName}</h2>
      </div>
    </Link>
  )
}

export default TopRatedBookItem
