import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import RestaurantCard from "./RestaurantCard";
import Shimmer from "./Shimmer";
import useOnlineStatus from "../utils/useOnlineStatus";
import { RESTAURANT_API_URL } from "../utils/constants";
import mockRestaurants from "../utils/mockData";

const extractRestaurants = (json) => {
  const cards = json?.data?.cards;
  if (!Array.isArray(cards)) return [];

  const restaurantCard = cards.find((item) =>
    Array.isArray(item?.card?.card?.gridElements?.infoWithStyle?.restaurants),
  );

  return (
    restaurantCard?.card?.card?.gridElements?.infoWithStyle?.restaurants || []
  );
};

const Body = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [notice, setNotice] = useState("");
  const onlineStatus = useOnlineStatus();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    setNotice("");

    if (!RESTAURANT_API_URL) {
      setListOfRestaurants(mockRestaurants);
      setFilteredRestaurants(mockRestaurants);
      setNotice(
        "Showing sample restaurants. Configure RESTAURANT_API_URL in .env to load live data.",
      );
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch(RESTAURANT_API_URL);
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const json = await response.json();
      const restaurants = extractRestaurants(json);

      if (restaurants.length === 0) {
        throw new Error("No restaurants returned from the API");
      }

      setListOfRestaurants(restaurants);
      setFilteredRestaurants(restaurants);
    } catch {
      setListOfRestaurants(mockRestaurants);
      setFilteredRestaurants(mockRestaurants);
      setNotice(
        "Live restaurant service could not be reached. Showing sample restaurants instead.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    const query = searchText.trim().toLowerCase();
    const filtered = listOfRestaurants.filter((res) =>
      res?.info?.name?.toLowerCase().includes(query),
    );
    setFilteredRestaurants(filtered);
  };

  const handleTopRated = () => {
    const filteredList = listOfRestaurants.filter((res) => {
      const rating = parseFloat(res?.info?.avgRatingString ?? res?.info?.avgRating);
      return !Number.isNaN(rating) && rating > 4;
    });
    setFilteredRestaurants(filteredList);
  };

  const handleReset = () => {
    setSearchText("");
    setFilteredRestaurants(listOfRestaurants);
  };

  if (onlineStatus === false) {
    return (
      <h1 className="offline-message">
        🔴 You are offline. Please check your internet connection!
      </h1>
    );
  }

  if (isLoading) {
    return <Shimmer />;
  }

  return (
    <div className="body">
      {notice && (
        <div className="notice-banner" role="status">
          {notice}
        </div>
      )}

      <div className="filter">
        <form className="search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search Restaurants"
            className="search-box"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button type="submit" className="btn-search">
            Search
          </button>
        </form>

        <button type="button" className="filter-btn" onClick={handleTopRated}>
          Top Rated Restaurants
        </button>

        <button type="button" className="filter-btn" onClick={handleReset}>
          Show All
        </button>
      </div>

      {filteredRestaurants.length === 0 ? (
        <div className="empty-state">
          <h3>No restaurants found</h3>
          <p>Try a different search term or reset your filters.</p>
        </div>
      ) : (
        <div className="res-container">
          {filteredRestaurants.map((res) => (
            <Link
              key={res.info.id}
              to={`/restaurants/${res.info.id}`}
              className="link"
            >
              <RestaurantCard resData={res.info} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Body;
