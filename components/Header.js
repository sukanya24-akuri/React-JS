import { useContext, useState } from "react";
import { LOGO_URL } from "../utils/constants";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/UseOnlineStatus";
import UserContext from "../utils/UserContext";
import { useSelector } from "react-redux";
const Header = () => {

  const [btnName,setBtnName]=useState("Login");
  const onlineStatus=useOnlineStatus();
  const {loggedUser}=useContext(UserContext);
 // console.log(loggedUser);
 const cartItems=useSelector((store)=>store.cart.items);
  return (
    <div className="flex justify-between bg-pink-200  shadow-lg rounded-lg">
      <div className="logo-container">
        <img
          className="w-[150px]"
          src={LOGO_URL}
        ></img>
      </div>
      <div className="flex items-center">
        <ul className="flex p-4 m-4">
          <li className="px-4">Online Status: {onlineStatus?"✔️":"🔴"}</li>
          <li className="px-4 hover:text-red-700"><Link to="/">Home</Link></li>
          <li className="px-4 hover:text-red-700"><Link to="/about">About Us</Link></li>
           <li className="px-4 hover:text-red-700"><Link to="/grocery">Grocery</Link></li>
          <li className="px-4 hover:text-red-700"><Link to="/contact">Contact Us</Link></li>
          <li className="px-4 hover:text-red-700"><Link to="/cart">Cart{cartItems.length}</Link></li>
          <button className="login hover:text-red-700" onClick={()=>
            {
              btnName === "Login"?
              setBtnName("Logout"):setBtnName("Login")
          }}>
            {btnName}</button>
        </ul>
         <h1>{loggedUser}</h1>
      </div>
    </div>
  );
};
export default Header;
