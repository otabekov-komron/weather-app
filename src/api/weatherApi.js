const API_KEY = "1ce6f06b8e344a5fbe2190943251409";
const BASE_URL = "https://api.weatherapi.com/v1";

export async function fetchWeather(city) {
  const response = await fetch(
    `${BASE_URL}/current.json?key=${API_KEY}&q=${city}`
  );
  if (!response.ok) {
    throw new Error("Failed to fetch weather data");
  }
  return await response.json();
}

export async function searchLocations(query) {
  const response = await fetch(
    `${BASE_URL}/search.json?key=${API_KEY}&q=${query}`
  );
  if (!response.ok) {
    throw new Error("Failed to search locations");
  }
  return await response.json();
}
