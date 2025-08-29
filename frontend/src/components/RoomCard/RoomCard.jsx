import { Link } from 'react-router-dom';
import './RoomCard.css';

export default function RoomCard({ room }) {
  return (
    <div className="card room-card">
      <img src={room.image} alt={room.title} />
      <div className="body">
        <div className="room-title">{room.title}</div>
        <div className="room-meta">{room.beds} · {room.size} · {room.view}</div>
        <div className="room-meta">Free Wi-Fi · Breakfast included · AC</div>
        <div className="room-meta"><span className="price">${room.price}/night</span></div>
        <Link to={`/room/${room.id}`} className="btn">See details</Link>
      </div>
    </div>
  );
}
