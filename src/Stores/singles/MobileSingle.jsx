import React from 'react'
import {mobileData} from '../data/mobiles'
import { useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { useCart } from '../context/CartContext'
const MobileSingle = () => {
const {id} = useParams()

const{addToCart,cartItems}=useCart()
    const products = mobileData.find((item)=>item.id===id)
  return (
    <>
     <Navbar/>
    <div className="indPage">
        <div className="indImg">
            <img src={products.image} alt="img" />
        </div>
        <div className="indDetails">
            <div className="indCompany">
                {products.company}
            </div>
            <div className="indModel">
                {products.model}
            </div>
            <div className="indDesc">
                {products.description}
            </div>
            <div className="indPrice">
                {products.price}
            </div>
           <button onClick={()=>addToCart(products)}>Add to Cart</button>
        </div>
    </div>
    </>
  )
}

export default MobileSingle