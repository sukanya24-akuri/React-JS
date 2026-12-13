import { useEffect } from "react";
import UserContext from "../utils/UserContext";

const User=(props)=>{

   useEffect(()=>{
//    const timer=  setInterval(()=>{
//         console.log("Namaste Dev")
//      },1000)
     console.log("useEffect")

     return()=>{
     //   clearInterval(timer);
        console.log("useEffect return")
     }

   },[]);
   console.log("render");
    return(
        <div className="p-4 m-5">
            <h1>Name: {props.name}</h1>
            <h2>Location: {props.location}</h2>
            <h3>Contact Email : {props.email}</h3>
               <div>
            Logged User: 
            <UserContext.Consumer>
                {({loggedUser})=>(
                    <h1 className="text-xl font-bold">
                        {loggedUser}
                    </h1>
                )
                }
            </UserContext.Consumer>
           </div>
        </div>
    )
}
export default User;
