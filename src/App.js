import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import RolesSection from "./components/RolesSection";
import Footer from "./components/Footer";
import "./index.css";

const BACKGROUND_IMAGES = [
  "/photos/1.jpg",
  "/photos/2.jpg",
  "/photos/3.jpg",
  "/photos/4.jpg",
  "/photos/6.jpg",
  "/photos/7.jpg",
  "/photos/8.jpg",
  "/photos/9.jpg",
  "/photos/10.jpg",
  "/photos/11.jpg",
  "/photos/12.jpg",
  "/photos/13.jpg",
  "/photos/14.jpg",
  "/photos/15.jpg",
  "/photos/16.jpg",
  "/photos/17.jpg",
  "/photos/18.jpg",
  
];

const BackgroundSlider = () => (
  <div className="bg-slider">
    {BACKGROUND_IMAGES.map((img, index) => (
      <div 
        key={index} 
        className="bg-slide" 
        style={{ 
          // This ensures the path points to the public folder correctly
          backgroundImage: `url(${process.env.PUBLIC_URL + img})`,
          // Negative delay ensures the first image starts visible immediately
          animationDelay: `-${index * 5}s` 
        }} 
      />
    ))}
    <div className="bg-overlay"></div>
  </div>
);
function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <Navbar />
        
        <main className="main-content">
          {/* TOP BLOCK: Image Box + Form */}
          <div className="hero-container">
            <BackgroundSlider /> 
            <div className="form-wrapper">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </div>

          {/* BOTTOM BLOCK: The Roles List */}
          <RolesSection /> 
          <Footer />
        </main>
      </div>
    </Router>
  );
}

export default App;