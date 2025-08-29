import './services.css';
import reception_1 from '../../assets/reception_1.jpg';
import family_room from '../../assets/dinning_02.jpg';
import spa_3 from '../../assets/spa_3.jpg';
import gym_1 from '../../assets/gym_1.jpg';
import tour_1 from '../../assets/tour_2.jpg';
import air_pic_1 from '../../assets/air_pic_1.jpg';

export default function Services() {
  const services = [
    { 
      title:'Airport Pickup', 
      text:'Start your stay stress-free with our convenient airport pickup service. Enjoy a comfortable ride from the airport directly to the hotel, ensuring a smooth and relaxing arrival', 
      img:air_pic_1
    },
    { 
      title:'24/7 Reception', 
      text:'Our friendly reception team is available around the clock to assist with check-ins, bookings, and any requests you may have - day or night, we’re always here for you.', 
      img:reception_1
    },
    { 
      title:'Luxury Spa', 
      text:'Indulge in ultimate relaxation at our luxury spa. From rejuvenating massages to soothing treatments, unwind and recharge your body and mind in serene surroundings.', 
      img:spa_3
    },
    { 
      title:'In-room Dining', 
      text:'Savor delicious meals from the comfort of your room. Our in-room dining service offers a wide range of options, delivered promptly so you can enjoy a private and relaxing dining experience.', 
      img:family_room
    },
    { 
      title:'Tour in Sri Lanka', 
      text:'Discover the best local attractions with the help of our expert tour desk. Whether it’s sightseeing, adventure, or cultural experiences, we’ll plan your perfect itinerary.', 
      img:tour_1
    },
    { 
      title:'Gym Access', 
      text:'Stay active during your stay with our fully equipped gym. From cardio machines to strength training equipment, maintain your fitness routine in a modern and comfortable environment.', 
      img:gym_1
    },
  ];

  return (
    <div className="services container">
      <h2 className="section-title">Services</h2>
      <p className="section-subtitle">Everything you need during your stay.</p>

      <div className="grid grid-3">
        {services.map((s, idx) => (
          <div key={s.title} className="service-card">
            <img src={s.img} alt={s.title} className="service-icon" />

            {/* Wrapper for text to stack title + description */}
            <div className="service-text">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
