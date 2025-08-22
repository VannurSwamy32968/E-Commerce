import React from 'react'
import {tvData} from "../data/tv"
const Tv = () => {
  const firstFive = tvData.slice(0, 5);
   return (
     <>
     <h2 style={{marginTop:"15px", marginLeft:"20px" }}>Televisions</h2>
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

export default Tv