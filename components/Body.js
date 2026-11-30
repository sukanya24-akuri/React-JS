import RestaurantCard from "./RestaurantCard";
import {  useState } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/UseOnlineStatus";
import useRestaurantCard from "../utils/useRestaurantCard";
const Body = () => {
 const {
    listOfRestaurant,
    filterRestaurant,
    setFilterRestaurant
  } = useRestaurantCard();
  const [searchText, setSearchText] = useState("");



  const onlineStatus=useOnlineStatus();
  if(onlineStatus===false)
  {
    return <h1>Looks Like you're office!! Please check you're internet connection</h1>
  }

  return listOfRestaurant.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter">
        <div className="search">
          <input
            type="text"
            className="search-box"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          />
          <button
            onClick={() => {
              const filteredText = listOfRestaurant.filter((res) =>
                res.info.name.toLowerCase().includes(searchText.toLowerCase())
              );
              setFilterRestaurant(filteredText);
            }}
          >
            search
          </button>
        </div>
        <button
          onClick={() => {
            const filter = listOfRestaurant.filter((res) => res.info.avgRating > 4);
            setFilterRestaurant(filter);
          }}
        >
          Top Rated Restaurants
        </button>
      </div>
      <div className="restaurant-container">
        {filterRestaurant.map((restaurant) => (
          <Link  key={restaurant.info.id} to={"/restaurant/"+restaurant.info.id}>
          <RestaurantCard resData={restaurant} />
          </Link>
        ))}
      </div>
    </div>
  );
};
export default Body;
