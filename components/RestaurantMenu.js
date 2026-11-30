
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";

import useRestaurantMenu from "../utils/UseRestaurantMenu";

const RestaurantMenu = () => {
 const {resId}=useParams();
  // useEffect(() => {
  //   fetchMenu();
  // }, [resId]);

  // const fetchMenu = async () => {
  //   const restaurantData=menuData[resId];
  //   if(!restaurantData)
  //   {
  //     console.log("Restaurant not found");
  //     setRestInfo("NOT_FOUND");
  //   }
  //   setRestInfo(restaurantData.data);
  // }
const resInfo=useRestaurantMenu(resId);

  if (resInfo === null) {
    return <Shimmer />;
  }
   if (resInfo === "NOT_FOUND") {
    return <h2>Restaurant not found!</h2>;
  }
  
    const { name, avgRating, costForTwoMessage, cuisines } =
    resInfo.cards[0].card.card.info;

  // Menu items
  const itemCards = resInfo.menuItems;
  return (
    <div className="menu">
      <h2>{name}</h2>
      <h3>Rating:{avgRating}</h3>
      <h4>{costForTwoMessage}</h4>
      <h4>{cuisines.join(", ")}</h4>
      <h2>Menu</h2>
     <ul>
            {itemCards.map((item)=>(
              <li key={item.id}>{item.name}- ₹{item.price}</li>
              ))}
      
     </ul>
    </div>
  );
};

export default RestaurantMenu;