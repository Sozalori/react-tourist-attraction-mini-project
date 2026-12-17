import TripCard from "./TripCard";

function TripList({ trips, onTagClick }) {
  return trips.length > 0 ? (
    <div>
      {trips.map((trip, index) => (
        <TripCard key={index} trip={trip} onTagClick={onTagClick} />
      ))}
    </div>
  ) : (
    <p className="text-center text-gray-500">ไม่พบสถานที่ท่องเที่ยว</p>
  );
}

export default TripList;