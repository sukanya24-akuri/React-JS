import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";

import useRestaurantMenu from "../utils/UseRestaurantMenu";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/cartSlice";

const RestaurantMenu = () => {
    const dispatch = useDispatch();
  const { resId } = useParams();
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
  const resInfo = useRestaurantMenu(resId);

  if (resInfo === null) {
    return <Shimmer />;
  }
  if (resInfo === "NOT_FOUND") {
    return (
      <h2 className=" p-10 m-10 text-3xl text-red-600">
        {" "}
        404- Restaurant Menu Doesn't Exist!
      </h2>
    );
  }

  const { name, avgRating, costForTwoMessage, cuisines } =
    resInfo.cards[0].card.card.info;


  const handleItems = (item) => {
    dispatch(addItem(item));
  };

  // Menu items
  const itemCards = resInfo.menuItems;
  return (
    <div className="p-4 m-4 ">
      <h2 className="font-mono font-bold text-2xl py-4 ">{name}</h2>
      <h3 className="py-1">Rating : {avgRating}</h3>
      <h4 className="py-1">Cose of Two : {costForTwoMessage}</h4>
      <h4 className="py-1">Cuisines : {cuisines.join(", ")}</h4>
      <h2 className=" font py-4">Menu</h2>

      <div className="flex flex-col items-left gap-3">
        {itemCards.map((item) => (
          <div
          data-testid="foodItems"
            key={item.id}
            className="flex items-center justify-between w-96 p-3 border rounded-l shadow-md bg-gray-300"
          >
            <span className="font-medium">
              {item.name} - ₹{item.price}
            </span>

            <button
              className="px-3 py-1 rounded-lg bg-black text-white shadow-lg"
              onClick={() => handleItems(item)}
            >
              ADD +
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestaurantMenu;
