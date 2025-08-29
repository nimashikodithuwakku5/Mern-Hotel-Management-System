import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";




import Home from "./pages/Home/Home";
import Book from "./pages/Book/Book";
import RoomDetail from "./pages/RoomDetail/RoomDetail";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import About from "./pages/About/About";
import "./index.css"; 
import Services from "./pages/Services/Services";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    <>
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book" element={<Book />} />
        <Route path="/room/:id" element={<RoomDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<About/>} />
        <Route path="/services" element={<Services/>} />

      </Routes>
      <Footer />
    </>
  );
}
