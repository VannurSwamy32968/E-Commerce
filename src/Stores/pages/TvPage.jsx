import React from "react";
import { tvData } from "../data/tv";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const TvPage = () => {
  return (
    <>
      <Navbar />
      <div className="pageSection">
        {tvData.map((item, id) => {
          return (
            <div key={item.id || index}>
             <Link to={`/tv/${item.id}`}> <div className="pageImg">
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

export default TvPage;
