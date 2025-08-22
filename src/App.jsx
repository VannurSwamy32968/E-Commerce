import React from "react";
import LandingPage from "./Stores/pages/LandingPage";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Mobilepage from "./Stores/pages/Mobilepage";
import ComputerPage from "./Stores/pages/ComputerPage";
import WatchPage from "./Stores/pages/WatchPage";
import MenPage from "./Stores/pages/MenPage";
import WomanPage from "./Stores/pages/WomanPage";
import AcPage from "./Stores/pages/AcPage";
import FridgePage from "./Stores/pages/FridgePage";
import FurniturePage from "./Stores/pages/FurniturePage";

import TvPage from "./Stores/pages/TvPage";
import KitchenPage from "./Stores/pages/KitchenPage";
import BookPage from "./Stores/pages/BookPage";
import MobileSingle from "./Stores/singles/MobileSingle";
import ComputerSingle from "./Stores/singles/ComputerSingle";
import AcSingle from "./Stores/singles/AcSingle";
import BookSingle from "./Stores/singles/BookSingle";
import FridgeSingle from "./Stores/singles/FridgeSingle";
import FurnitureSingle from "./Stores/singles/FurnitureSingle";
import KitchenSingle from "./Stores/singles/KitchenSingle";
import MenSingle from "./Stores/singles/MenSingle";
import TvSingle from "./Stores/singles/TvSingle";
import WatchSingle from "./Stores/singles/WatchSingle";
import WomanSingle from "./Stores/singles/WomanSingle";
import UserCart from "./Stores/UserCart";
import SpeakerPage from "../src/Stores/components/Speaker";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/mobiles" element={<Mobilepage />} />
        <Route path="/computers" element={<ComputerPage />} />
        <Route path="/watches" element={<WatchPage />} />
        <Route path="/menFashion" element={<MenPage />} />
        <Route path="/womanFashion" element={<WomanPage />} />
        <Route path="/ac" element={<AcPage />} />
        <Route path="/fridge" element={<FridgePage />} />
        <Route path="/furniture" element={<FurniturePage />} />
        <Route path="/speakers" element={<SpeakerPage />} />
        <Route path="tv" element={<TvPage />} />
        <Route path="/kitchen" element={<KitchenPage />} />
        <Route path="/books" element={<BookPage />} />
        <Route path="/mobiles/:id" element={<MobileSingle />} />
        <Route path="/computers/:id" element={<ComputerSingle />} />
        <Route path="/ac/:id" element={<AcSingle />} />
        <Route path="/books/:id" element={<BookSingle />} />
        <Route path="/fridge/:id" element={<FridgeSingle />} />
        <Route path="/furniture/:id" element={<FurnitureSingle />} />
        <Route path="/kitchen/:id" element={<KitchenSingle />} />
        <Route path="/men/:id" element={<MenSingle />} />
        <Route path="/tv/:id" element={<TvSingle />} />
        <Route path="/watches/:id" element={<WatchSingle />} />
        <Route path="/womanFashion/:id" element={<WomanSingle />} />
        <Route path="/cart" element={<UserCart />} />
      </Routes>
    </>
  );
};

export default App;
