import React from 'react'
import Navbar from '../components/Navbar'
import { useParams } from 'react-router-dom'
import { booksData } from '../data/books'
const BookSingle = () => {
    const{id} = useParams()
    const products = booksData.find((item)=>item.id ===id)
  return (
     <>
      <Navbar/>
      <div className="indPage">
        <div className="indImg">
          <img src={`/${products.image}`} alt="img" />
        </div>
        <div className="indDetails">
          <div className="indCompany">{products.author}</div>
          <div className="indModel">{products.title}</div>
          <div className="indDesc">{products.description}</div>
          <div className="indPrice">{products.price}</div>
          <button>Add to Cart</button>
        </div>
      </div>
    </>
  )
}

export default BookSingle