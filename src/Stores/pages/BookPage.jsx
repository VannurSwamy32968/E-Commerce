import Navbar from "../components/Navbar";
import { booksData } from "../data/books";
import React from "react";
import { Link } from "react-router-dom";
const BookPage = () => {
  return (
    <>
      <Navbar />
      <div className="pageSection">
        {booksData.map((item, index) => (
          <div key={item.id || index}>
            <Link to={`/books/${item.id}`}>
              <div className="pageImg">
                <img style={{ height: "230px" }} src={item.image} alt="img" />
              </div>
            </Link>
            <div className="proModel">
              {item.author}, {item.title}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default BookPage;
