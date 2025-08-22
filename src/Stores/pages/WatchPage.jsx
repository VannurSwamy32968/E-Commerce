import React from "react";
import { watchData } from "../data/watch";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
const WatchPage = () => {
  return (
    <>
      <Navbar />
      <div className="pageSection">
        {watchData.map((item, id) => {
          return (
            <div key={item.id || index}>
              <Link to={`/watches/${item.id}`}>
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

export default WatchPage;
