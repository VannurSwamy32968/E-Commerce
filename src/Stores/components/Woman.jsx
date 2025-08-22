import React from 'react'
import {womanData} from '../data/woman'
const Woman = () => {
   const firstFive = womanData.slice(0, 5);
    return (
      <>
      <h2 style={{marginTop:"15px", marginLeft:"20px" }}>Woman Fashion</h2>
        <div className="proSection">
          {firstFive.map((item, index) => {
            return (
              <div className="imgBox" key={index}>
                <img className="proImg" src={item.image} alt="img" />
              </div>
            );
          })}
        </div>
      </>
    );
}

export default Woman