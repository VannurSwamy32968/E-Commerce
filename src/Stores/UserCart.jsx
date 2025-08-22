import React from 'react'
import { useCart } from './context/CartContext'
const UserCart = () => {
    const{cartItems,addToCart} =useCart()
  return (
    <div>

        {cartItems.map((item)=>{
            return(
                <div className="cartSection">
                    <div className="cartImg">
                        <img src={item.image} alt="" />
                    </div>
                    <div className="cartDetails">
                        <h3>{item.product}</h3>
                    </div>
                    <h2>{item.price}</h2>
                    <h3>{item.model}</h3>
                </div>
            )
        })}
    </div>
  )
}

export default UserCart