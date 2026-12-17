const API_URL = "http://localhost:4001/trips";

export async function fetchTrips(keywords) {
  const response = await fetch(`${API_URL}?keywords=${encodeURIComponent(keywords)}`);
  const result = await response.json();
  return result.data;
}