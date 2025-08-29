import React from "react";
import "./About.css";
import spa_01 from "../../assets/spa_01.jpg";
import env_room_1 from "../../assets/env_room_1.jpg";
import food_01 from "../../assets/food_01.jpg";
import history_2 from "../../assets/history_2.jpg";
import owners_1 from "../../assets/owners_1.jpg";
import hotel_img from "../../assets/hotel_img.jpg";
import couple_1 from "../../assets/couple_1.jpg";
import pool_02 from "../../assets/pool_3.jpg";




export default function About() {
  // ✅ State and data at the top (not inside return)
  const sliderImages = [hotel_img, env_room_1, spa_01,food_01, couple_1];
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const showSlide = (index) => {
    const newIndex = (index + sliderImages.length) % sliderImages.length;
    setCurrentIndex(newIndex);
  };
  

  return (
    <div className="about-page container">
      
      {/* ------------------- ABOUT CONTENT ------------------- */}
      <h2 className="section-title">About Us</h2>
      <p className="section-subtitle">
        A legacy of hospitality, built with trust and care.
      </p>

      {/* ------------------- HERO SLIDER ------------------- */}
      <div className="hero-slider">
        {sliderImages.map((img, idx) => (
          <div
            key={idx}
            className={`hero-slide ${idx === currentIndex ? "active" : ""}`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}

        {/* Dots */}
        <div className="dots">
          {sliderImages.map((_, idx) => (
            <span
              key={idx}
              className={`dot ${idx === currentIndex ? "active" : ""}`}
              onClick={() => showSlide(idx)}
            />
          ))}
        </div>

        {/* Arrows */}
        <div className="arrow left" onClick={() => showSlide(currentIndex - 1)}>
          &#10094;
        </div>
        <div className="arrow right" onClick={() => showSlide(currentIndex + 1)}>
          &#10095;
        </div>
      </div>
      {/* ---------------- END HERO SLIDER ---------------- */}

      

      {/* Hotel History */}
      <div className="about-section">
        <img src={history_2} alt="Hotel History" />
        <div>
          <h3>Our History</h3>
          <p>
            Azure Bay Hotel began as a family-owned retreat in the early 1980s,
            built with the vision of offering travelers a place where comfort
            meets the calmness of the sea. Over the decades, we have grown into
            a landmark destination, blending timeless tradition with modern
            amenities.
          </p>
        </div>
      </div>

      {/* Ownership / Team */}
      <div className="about-section reverse">
        <img src={owners_1} alt="Hotel Team" />
        <div>
          <h3>Our Ownership</h3>
          <p>
            Still proudly managed by the founding family, our leadership
            believes in personal connections. Every guest is welcomed not just
            as a visitor but as part of our extended family. Our dedicated team
            works tirelessly to ensure that every detail of your stay is
            memorable.
          </p>
        </div>
      </div>

      {/* Hospitality */}
      <div className="about-section">
        <img src={pool_02} alt="Hospitality" />
        <div>
          <h3>Our Promise of Care</h3>
          <p>
            At Azure Bay, hospitality is not just a service-it is a way of life.
            From a warm greeting at check-in to thoughtful surprises during your
            stay, we aim to make every guest feel valued. Many of our visitors
            return year after year, drawn by our sincere dedication to comfort
            and care.
          </p>
        </div>
      </div>
    </div>
  );
}
