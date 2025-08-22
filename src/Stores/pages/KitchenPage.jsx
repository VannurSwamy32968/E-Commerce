import React from "react";
import Navbar from "../components/Navbar";
import { kitchenData } from "../data/kitchen";
import { Link } from "react-router-dom";

const KitchenPage = () => {
  return (
    <>
      <Navbar />
      <div className="pageSection">
        {kitchenData.map((item, id) => {
          return (
            <div key={item.id || index}>
              <Link to={`/kitchen/${item.id}`}>
                <div className="pageImg">
                  <img src={item.image} alt="img" />
                </div>
              </Link>
              <div className="proModel">
                {item.brand} , {item.model}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default KitchenPage;
