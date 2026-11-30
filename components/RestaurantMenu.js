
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
    return <h2 className=" p-10 m-10 text-3xl text-red-600"> 404- Restaurant Menu Doesn't Exist!</h2>;
  }
  
    const { name, avgRating, costForTwoMessage, cuisines } =
    resInfo.cards[0].card.card.info;

  // Menu items
  const itemCards = resInfo.menuItems;
  return (
    <div className="p-4 m-4 ">
      <h2 className="font-mono font-bold text-2xl py-4 ">{name}</h2>
      <h3 className="py-1">Rating : {avgRating}</h3>
      <h4 className="py-1">Cose of Two : {costForTwoMessage}</h4>
      <h4 className="py-1">Cuisines : {cuisines.join(", ")}</h4>
      <h2 className=" font py-4">Menu</h2>
     <ul className="list-disc pl-5">
            {itemCards.map((item)=>(
              <li key={item.id}>{item.name}- ₹{item.price}</li>
              ))}
      
     </ul>
    </div>
  );
};

export default RestaurantMenu;