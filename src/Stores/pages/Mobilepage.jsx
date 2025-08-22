import React, { useState } from "react";
import { mobileData } from "../data/mobiles";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
const Mobilepage = () => {
  const [selectedProduct, setSelectedProduct] = useState([]);
  const companyHandler = (thing) => {
    if (selectedProduct.includes(thing)) {
      setSelectedProduct(selectedProduct.filter((item) => item !== thing));
    } else {
      setSelectedProduct([...selectedProduct,thing]);
    }
  };

const filteredProduct = selectedProduct.length===0 ?
mobileData: mobileData.filter((item)=>selectedProduct.includes(item.company))

  return (
    <>
      <Navbar />
      <div className="fullPage">
        <div className="proSelect">
          {mobileData.map((product) => {
            return (
              <div>
                <label>
                  <input
                    type="checkbox"
                    checked={selectedProduct.includes(product.company)}
                    onChange={() => companyHandler(product.company)}
                  />
                  {product.company}
                </label>
              </div>
            );
          })}
        </div>

        <div className="pageSection">
          {filteredProduct.map((item, id) => {
            return (
              <div key={item.id || index}>
                <Link to={`/mobiles/${item.id}`}>
                  <div className="pageImg">
                    <img src={item.image} alt="img" />
                  </div>
                </Link>
                <div className="proModel">
                  {item.company} , {item.model}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Mobilepage;
