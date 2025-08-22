import React from "react";
import { booksData } from "../data/books";
const Books = () => {
  const firstFive = booksData.slice(0, 5);
  return (
    <>
      <h2 style={{ marginTop: "15px", marginLeft: "20px" }}>Books</h2>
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
};

export default Books;
