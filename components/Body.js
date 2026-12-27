import RestaurantCard,{withPromotedLabel} from "./RestaurantCard";
import {  useContext, useState } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/UseOnlineStatus";
import useRestaurantCard from "../utils/useRestaurantCard";
import UserContext from "../utils/UserContext";
const Body = () => {
 const {
    listOfRestaurant,
    filterRestaurant,
    setFilterRestaurant
  } = useRestaurantCard();
  const [searchText, setSearchText] = useState("");
  const{loggedUser,setUserName}=useContext(UserContext);

const RestaurantWithPromotedLabel= withPromotedLabel(RestaurantCard);

  const onlineStatus=useOnlineStatus();
  if(onlineStatus===false)
  {
    return <h1>Looks Like you're office!! Please check you're internet connection</h1>
  }

  return listOfRestaurant.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter flex">
        <div className=" search p-4 m-4">
          <input
            type="text"
            data-testid="searchInput"
            className="border border-solid border-black"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          />
          <button className="px-3 bg-green-100 m-4 py-2 rounded-lg w-35"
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
         <div className=" search p-4 m-4 flex items-center ">
        <button className="px-3 bg-gray-100 m-4 py-2 rounded-lg"
          onClick={() => {
            const filter = listOfRestaurant.filter((res) => res.info.avgRating > 4);
            setFilterRestaurant(filter);
          }}
        >
          Top Rated Restaurants
        </button>
        </div>
        <div className=" search p-4 m-4 flex items-center ">
          <label>Logged User: </label>
          <input className=" border border-black p-2"
          value={loggedUser}
          onChange={(e)=>setUserName(e.target.value)}
          />
      
        </div>
      </div>
      <div className="flex flex-wrap">
        {filterRestaurant.map((restaurant) => (
          <Link  key={restaurant.info.id} to={"/restaurant/"+restaurant.info.id}>
            
               { restaurant.info.isOpen?(<RestaurantWithPromotedLabel resData={restaurant}/>):(
                 <RestaurantCard resData={restaurant} />
               )
              }
              
            
         
          </Link>
        ))}
      </div>
    </div>
  );
};
export default Body;
