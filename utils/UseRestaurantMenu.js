import { useEffect, useState } from "react";
import menuData from "../utils/menuData";

const useRestaurantMenu=(resId)=>{

    const[resInfo,setRestInfo]=useState(null);
    useEffect(()=>{
fetchData();
    },[resId]);


    const fetchData=async ()=>{
 const data = menuData[resId];
if(!data)
    {
      console.log("Restaurant not found");
      setRestInfo("NOT_FOUND");
      return;
    }

setRestInfo(data.data);

    };
    return resInfo;
};
export default useRestaurantMenu;