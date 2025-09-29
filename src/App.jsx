import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import RedS from "./pages/RedS";
import YellowS from "./pages/YellowS";
import GreenS from "./pages/GreenS";
import BlueS from "./pages/BlueS";
import CreamS from "./pages/CreamS";
import HeroS from "./pages/HeroS";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Reds" element={<RedS />} />
        <Route path="/YellowS" element={<YellowS />} />
        <Route path="/GreenS" element={<GreenS />} />'
        <Route path="/BlueS" element={<BlueS />} />
        <Route path="/CreamS" element={<CreamS/>} />
        <Route path="/HeroS" element={<HeroS/>} />
      </Routes>
    </Router>
  );
}

export default App;
