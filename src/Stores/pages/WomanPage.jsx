import React from "react";
import { womanData } from "../data/woman";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
const Woman = () => {
  return (
    <>
      <Navbar />
      <div className="pageSection">
        {womanData.map((item, id) => {
          return (
            <div key={item.id || index}>
              <Link to={`/womanFashion/${item.id}`}><div className="pageImg">
                <img src={item.image} alt="img" />
              </div></Link>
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

export default Woman;
