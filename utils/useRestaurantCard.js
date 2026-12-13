import { useEffect,useState } from "react";

const useRestaurantCard=()=>{


      const [listOfRestaurant, setListOfRestaurant] = useState([]);
      const[filterRestaurant,setFilterRestaurant]=useState([]);

    useEffect(()=>{
fetchList();
    },[]);


const fetchList= async ()=>{

     const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.4875418&lng=78.3953462&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );

  

    const json= await data.json();

     const restaurants =
      json.data.cards[4].card.card.gridElements.infoWithStyle.restaurants;

     setListOfRestaurant(restaurants);
     setFilterRestaurant(restaurants);
};
      return {
    listOfRestaurant,
    filterRestaurant,
    setFilterRestaurant
  };
};

export default useRestaurantCard;