import './FacilityCard.css';


export default function FacilityCard({ image, title, text, reverse }) {
  return (
    <div className={`facility-card ${reverse ? 'reverse' : ''}`}>
      <div className="facility-image">
        <img src={image} alt={title} />
      </div>
      <div className="facility-content">
        <h4>{title}</h4>
        <p>{text}</p>
      </div>
    </div>
  )
}
