import React from "react";
import { fridgeData } from "../data/fridge";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
const FridgeSingle = () => {
  const { id } = useParams();
  const products = fridgeData.find((item) => item.id === id);
  return (
    <>
      <Navbar />
      <div className="indPage">
        <div className="indImg">
          <img src={products.image} alt="img" />
        </div>
        <div className="indDetails">
          <div className="indCompany">{products.brand}</div>
          <div className="indModel">{products.model}</div>
          <div className="indDesc">{products.description}</div>
          <div className="indPrice">{products.price}</div>
          <button>Add to Cart</button>
        </div>
      </div>
    </>
  );
};

export default FridgeSingle;
