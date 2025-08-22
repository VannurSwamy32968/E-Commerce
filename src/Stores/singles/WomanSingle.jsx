import React from "react";
import Navbar from "../components/Navbar";
import { useParams } from "react-router-dom";
import { womanData } from "../data/woman";

const WomanSingle = () => {
    const {id} = useParams()
    const products = womanData.find((item)=>item.id === id)
  return (
    <>
      <Navbar/>
      <div className="indPage">
        <div className="indImg">
          <img style={{width:"350px", height:"350px"}} src={products.image} alt="img" />
        </div>
        <div className="indDetails">
          <div className="indCompany">{products.company}</div>
          <div className="indModel">{products.model}</div>
          <div className="indDesc">{products.description}</div>
          <div className="indPrice">{products.price}</div>
          <button>Add to Cart</button>
        </div>
      </div>
    </>
  );
};

export default WomanSingle;
