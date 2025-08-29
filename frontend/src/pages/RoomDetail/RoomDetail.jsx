import { useParams, Link } from "react-router-dom";
import rooms from "../../data/rooms";
import { useState } from "react";
import BookingModal from "../../components/BookingModal/BookingModal";
import './RoomDetail.css'

export default function RoomDetail() {
  const { id } = useParams();
  const room = rooms.find((r) => String(r.id) === String(id));
  const [open, setOpen] = useState(false);

  if (!room) return <div>Room not found. <Link to="/">Go home</Link></div>;

  return (
    <div className="rcontainer">
      <h2>{room.title}</h2>
      <img src={room.image} alt={room.title} />

      <div className="room-details">
        <p><strong>Beds:</strong> {room.beds}</p>
        <p><strong>Size:</strong> {room.size}</p>
        <p><strong>View:</strong> {room.view}</p>
        <p><strong>Price per night:</strong> ${room.price}</p>
        <p>{room.description}</p>
        
        <div className="amenities">
          <strong>Amenities:</strong>
          <ul>
            {room.amenities.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <button onClick={() => setOpen(true)}>Book Now</button>
      <BookingModal open={open} onClose={() => setOpen(false)} room={room} />
    </div>
  );
}
