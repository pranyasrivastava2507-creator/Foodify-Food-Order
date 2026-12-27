import { CDN_URL, FALLBACK_LOGO } from "../utils/constants";

const RestaurantCard = ({ resData }) => {
  if (!resData) return null;

  const imageUrl =
    resData.cloudinaryImageId && CDN_URL
      ? `${CDN_URL}${resData.cloudinaryImageId}`
      : FALLBACK_LOGO;

  const rating = resData.avgRatingString ?? resData.avgRating ?? "N/A";
  const cost =
    typeof resData.costForTwo === "number"
      ? `₹${resData.costForTwo} for two`
      : resData.costForTwo || "Price unavailable";
  const deliveryTime = resData.sla?.deliveryTime ?? resData.deliveryTime;

  return (
    <div className="res-card">
      <img
        className="res-logo"
        src={imageUrl}
        alt={resData.name || "Restaurant"}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = FALLBACK_LOGO;
        }}
      />
      <h3>{resData.name}</h3>
      <h4>{resData.cuisines?.join(", ") || "Various Cuisines"}</h4>
      <h4>{rating} ⭐</h4>
      <h4>{cost}</h4>
      {deliveryTime != null && <h4>{deliveryTime} minutes</h4>}
    </div>
  );
};

export default RestaurantCard;