import { useDispatch, useSelector } from "react-redux";
import { getWeather, setRegion } from "./store/weatherSlice";
import { useEffect, useState } from "react";
import { Cloudy, Search, SunnyIcon } from "./assets/icons";
import { searchLocations } from "./api/weatherApi";

function App() {
  const dispatch = useDispatch();
  const { data, region } = useSelector((state) => state.weather);
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    dispatch(getWeather(region));
  }, [region]);

const handleSearch = async (e) => {
  e.preventDefault();

  if (searchValue.trim()) {
    dispatch(setRegion(searchValue.trim()));
    setSearchValue("");
  }
};


  const handleRegionClick = (city) => {
    dispatch(setRegion(city));
  };
  const [suggestions, setSuggestions] = useState([]);

const handleInputChange = async (e) => {
  const value = e.target.value;
  setSearchValue(value);

  if (value.length > 2) {
    try {
      const results = await searchLocations(value);
      setSuggestions(results);
    } catch (err) {
      console.error("Error searching locations", err);
    }
  } else {
    setSuggestions([]);
  }
};

const handleSuggestionClick = (locationName) => {
  dispatch(setRegion(locationName));
  setSearchValue("");
  setSuggestions([]);
};

  const uzbekistanRegions = [
    "Tashkent",
    "Samarkand",
    "Bukhara",
    "Andijan",
    "Fergana",
    "Namangan",
    "Nukus",
    "Navoi",
    "Kokand",
  ];

  const weatherCondition = data?.current?.condition?.text?.toLowerCase();
  const backgroundImage =
    weatherCondition?.includes("sun") || weatherCondition?.includes("clear")
      ? "sunny"
      : "cloudy";

  return (
    <div
      className={`main-container ${backgroundImage}`}
      
    >
      <div className="left-side">
        <h1 className="logo">The Weather</h1>
        <div className="left-side-content">
          <h3 className="gradus">
            {data ? `${data.current.temp_c}°` : "Loading..."}
          </h3>
          <div className="location-time">
            <h2>{data?.location?.name}</h2>
            <p>{data ? new Date(data.location.localtime).toLocaleString() : ""}</p>
          </div>
          <div className="weather-type">
           {weatherCondition?.includes("sun") || weatherCondition?.includes("clear")
      ? <SunnyIcon/>
      : <Cloudy/>}
            <p>{data?.current?.condition?.text}</p>
          </div>
        </div>
      </div>
      <div className="right-side">
        <form onSubmit={handleSearch} className="search-box">
  <input
  type="text"
  placeholder="Search for a city..."
  value={searchValue}
  onChange={handleInputChange}
/>

  {suggestions.length > 0 && (
  <div className="autocomplete-list">
    {suggestions.map((item) => (
      <div
        key={item.id || item.name}
        className="autocomplete-item"
        onClick={() => handleSuggestionClick(item.name)}
      >
        {item.name}, {item.country}
      </div>
    ))}
  </div>
)}

  <button type="submit">
    <Search />
  </button>
</form>

        <div className="city-list">
          {uzbekistanRegions.map((city) => (
            <div
              key={city}
              className="city-card"
              onClick={() => handleRegionClick(city)}
              style={{ cursor: "pointer" }}
            >
              <p>{city}</p>
            </div>
          ))}
        </div>
        <div className="weather-forecast">
          <h1>Weather Details</h1>
          <div className="forecast-card">
            <p>Condition</p>
            <p>{data?.current?.condition?.text}</p>
          </div>
          <div className="forecast-card">
            <p>Humidity</p>
            <p>{data?.current?.humidity}%</p>
          </div>
          <div className="forecast-card">
            <p>Wind</p>
            <p>{data?.current?.wind_kph} km/h</p>
          </div>
          <div className="forecast-card">
            <p>Precipitation</p>
            <p>{data?.current?.precip_mm} mm</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
