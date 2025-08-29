import './Hero.css'
import hotel_6 from "../../assets/hotel_04.jpg";



export default function Hero() {
  return (
    <section className="container">
      <div className="hero card">
        <img src={hotel_6} alt="Head image" />
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>Azure Bay Hotel</h1>
            <p>Unwind in luxury, discover the city, and make every stay unforgettable - all from your premium haven at  Hotel</p>
            <a href="#rooms" className="btn btn-outline">Browse Rooms</a>
          </div>
        </div>
      </div>
    </section>
  )
}