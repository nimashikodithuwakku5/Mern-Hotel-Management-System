import React, { useRef } from "react";
import Hero from "../../components/Hero/Hero.jsx";
import RoomCard from "../../components/RoomCard/RoomCard.jsx";
import FacilityCard from "../../components/FacilityCard/FacilityCard.jsx";
import rooms from "../../data/rooms.js";
import facilities from "../../data/facilities.js";
import "./Home.css";   // 👈 import css here

export default function Home() {
  const scrollRef = useRef();

  const scroll = (direction) => {
    if (direction === "left") {
      scrollRef.current.scrollBy({ left: -350, behavior: "smooth" });
    } else {
      scrollRef.current.scrollBy({ left: 350, behavior: "smooth" });
    }
  };

  return (
    <main>
      {/* Hero Section */}
      <Hero />

      {/* Rooms Section - Scrollable Carousel */}
      <section id="rooms" className="container section">
        <h2 className="section-title">Choose your room</h2>
        <p className="section-subtitle">
          Hand-picked spaces with comfy beds, fresh linens, and delightful views.
        </p>

        <div className="carousel-wrapper">
          <button className="arrow left" onClick={() => scroll("left")}>
            &lt;
          </button>
          <div className="rooms-carousel" ref={scrollRef}>
            {rooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
          <button className="arrow right" onClick={() => scroll("right")}>
            &gt;
          </button>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="container section">
        <h2 className="section-title">Facilities & Experiences</h2>
        <p className="section-subtitle">
          Everything you need for a relaxing stay.
        </p>
        <div>
          {facilities.map((facility, index) => (
            <FacilityCard
              key={facility.title}
              image={facility.image} // image from facilities.js
              title={facility.title}
              text={facility.text}
              reverse={index % 2 !== 0} // alternate left/right layout
            />
          ))}
        </div>
      </section>
    </main>
  );
}
