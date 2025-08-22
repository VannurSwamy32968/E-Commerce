import React from "react";
import { Link, useNavigate } from "react-router-dom";
const Navbar = () => {
  const navigate = useNavigate()
  return (
    <>
      <div className="navSection">
    
        <div className="title" onClick={()=>navigate('/')} >Cartify</div>
      
        <div className="search">
          <input type="text" placeholder="Search..." />
        </div>
        <div className="user">
          <div className="userDetail">SignIn/SignUp</div>
          
            <div className="cart" onClick={()=>navigate('/cart')}>Cart</div>
          
        </div>
      </div>
      <div className="subMenu">
        <ul>
          
            <li onClick={()=>navigate('/mobiles')}>Mobiles</li>
        
          
            <li onClick={()=>navigate('/computers')}>Computers</li>
         
         
            <li onClick={()=>navigate('/watches')}>Watches</li>
          
          
            <li onClick={()=>navigate('/menFashion')} >Men Fashion</li>
       
       
            <li onClick={()=>navigate('/womanFashion')}>Woman Fashion</li>
    
       
            <li onClick={()=>navigate('/furniture')}>Furniture</li>
 
         
            <li onClick={()=>navigate('/ac')}>Ac</li>
          
         
            <li onClick={()=>navigate('/kitchen')}>Kitchen</li>
     
        
            <li onClick={()=>navigate('/fridge')}>Fridge</li>
    
         
            <li onClick={()=>navigate('/tv')}>TV</li>
         
        
            <li onClick={()=>navigate('/speakers')}>Speakers</li>
        
       
            <li onClick={()=>navigate('/books')}>Books</li>
          
        </ul>
      </div>
    </>
  );
};

export default Navbar;
