import { useState, useEffect } from "react";
import SearchBox from "./components/SearchBox";
import TripList from "./components/TripList";
import { fetchTrips } from "./services/tripApi";
import { addKeyword } from "./utils/keywords";

function App() {
  const [keywords, setKeywords] = useState("");
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    fetchTrips(keywords).then((data) => setTrips(data));
  }, [keywords]);

  const handleTagClick = (tag) => {
    setKeywords(addKeyword(keywords, tag));
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="my-6 text-center text-4xl font-semibold text-sky-500">เที่ยวไหนดี</h1>
      <SearchBox value={keywords} onChange={setKeywords} />
      <TripList trips={trips} onTagClick={handleTagClick} />
    </div>
  );
}

export default App;