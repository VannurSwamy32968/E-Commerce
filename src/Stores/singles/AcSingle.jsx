import React from "react";
import { useParams } from "react-router-dom";
import { acData } from "../data/ac";
import Navbar from "../components/Navbar";

const AcSingle = () => {
  const { id } = useParams();
  const products = acData.find((item) => item.id === id);
  return (
    <>
      <Navbar/>
      <div className="indPage">
        <div className="indImg">
          <img src={products.image} alt="img" />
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

export default AcSingle;
