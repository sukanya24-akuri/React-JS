
import { useContext } from "react";
import { RESTAURANT_IMAGE } from "../utils/constants";
import UserContext from "../utils/UserContext";
const RestaurantCard=(props)=>{
  const{resData}=props;
//  console.log(resData);
  const{info}=resData;
  const {loggedUser}=useContext(UserContext);

    return(
        <div data-testid="resCard" className="p-4 m-3 w-[250px] bg-gray-100 rounded-lg h-[450px] hover:bg-gray-200">
        <img className="res-logo rounded-lg w-[320px] h-[200px] "
alt="res-logo" 
src={ RESTAURANT_IMAGE + info.cloudinaryImageId }         />
  
        <h3 className="font-bold py-2 text-lg">{info.name}</h3>
        <h4>{info.cuisines.join(", "
        )}</h4>
        <h5>{info.sla.slaString} delivery time</h5>
        <h5>{info.avgRating} stars</h5>
        <h5>{info.costForTwo}</h5>
        <h5>{loggedUser}</h5>

        </div>
    );
};
export default RestaurantCard;

export const withPromotedLabel=(RestaurantCard)=>{
  return (props)=>{
    return(
      <div>
        <label className="absolute p-2 m-3 rounded-lg bg-blue-500/90 text-white">Promoted</label>
        <RestaurantCard {...props}/>
      </div>
    )
  }
}