import { useEffect } from "react";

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
        </div>
    )
}
export default User;
