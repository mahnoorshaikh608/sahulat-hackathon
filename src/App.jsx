
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";


import Navbar from "./Components/Navbar";

import Home from "./Pages/Home";
import Services from "./Pages/Services";
import About from "./Pages/About";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";


function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/services" element={<Services />} />

        <Route path="/about" element={<About />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
