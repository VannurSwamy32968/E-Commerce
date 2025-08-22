import React from "react";
import Navbar from "../components/Navbar";
import { acData } from "../data/ac";
import { Link } from "react-router-dom";

const AcPage = () => {
  return (
    <>
      <Navbar />
      <div className="pageSection">
        {acData.map((item, id) => {
          return (
            <div key={item.id || index}>
              <Link to={`/ac/${item.id}`}>
                <div className="pageImg">
                  <img src={item.image} alt="img" />
                </div>
              </Link>
              <div className="proModel">
                {item.model} , {item.model}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default AcPage;
