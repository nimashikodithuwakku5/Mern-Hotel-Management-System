import facilities from './facilities'; // your facilities.js
import FacilityCard from './FacilityCard';

export default function FacilitiesList() {
  return (
    <div>
      {facilities.map((facility, index) => (
        <FacilityCard
          key={index}
          image={facility.image}
          title={facility.title}
          text={facility.text}
          reverse={index % 2 !== 0} // alternate sides automatically
        />
      ))}
    </div>
  );
}
