import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Shimmer from "./Shimmer";
import { MENU_API_URL } from "../utils/constants";

const extractCategories = (json) => {
  const cards = json?.data?.cards;
  if (!Array.isArray(cards)) return [];

  const grouped = cards.find((c) => c?.groupedCard?.cardGroupMap?.REGULAR?.cards);
  const regularCards = grouped?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];

  return regularCards
    .map((entry) => entry?.card?.card)
    .filter((card) => Array.isArray(card?.itemCards) && card.itemCards.length > 0);
};

const RestaurantMenu = () => {
  const { resId } = useParams();
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [restaurantName, setRestaurantName] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMenu = async () => {
      setIsLoading(true);
      setError("");

      if (!MENU_API_URL) {
        setError("Configure MENU_API_URL in .env to load live restaurant menus.");
        setIsLoading(false);
        return;
      }

      try {
        const response = await fetch(`${MENU_API_URL}${encodeURIComponent(resId)}`);
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const json = await response.json();
        const infoCard = json?.data?.cards?.find((c) => c?.card?.card?.info?.name);
        setRestaurantName(infoCard?.card?.card?.info?.name || "Restaurant Menu");

        const menuCategories = extractCategories(json);
        setCategories(menuCategories);
        setSelectedCategory(menuCategories[0] || null);
      } catch {
        setError("Unable to load the menu right now. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchMenu();
  }, [resId]);

  if (isLoading) return <Shimmer />;

  if (error) {
    return (
      <div className="menu">
        <p>{error}</p>
        <Link to="/" className="link">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="menu">
      <h1>{restaurantName}</h1>

      {categories.map((category, index) => (
        <button
          type="button"
          key={category.title || index}
          className="filter-btn"
          onClick={() => setSelectedCategory(category)}
        >
          {category.title}
        </button>
      ))}

      {selectedCategory && (
        <div>
          <h2>{selectedCategory.title}</h2>
          <ul>
            {selectedCategory.itemCards?.map((item) => {
              const info = item?.card?.info;
              const rawPrice = info?.price ?? info?.defaultPrice ?? 0;
              return (
                <li key={info?.id}>
                  <h3>{info?.name}</h3>
                  {info?.category && <p>{info.category}</p>}
                  <p>₹{(rawPrice / 100).toFixed(2)}</p>
                  {info?.description && <p>{info.description}</p>}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

export default RestaurantMenu;
