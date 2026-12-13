import React from "react";
import User from "./User";
import UserClass from "./UserClass";


class AboutUs extends React.Component{

    constructor(props)
    {
        super(props);
       // console.log("parent constructor")
    }
    componentDidMount()
    {
       //  console.log("parent componentDidMount");
    }
    render()
    {
        console.log("parent render")
        return(
<User name={"Lalli (CC)"} location={"Banglore"} email={"lalli@namaste.com"} />

        );
    }
}









// const AboutUs=()=>{
//     return (
//         <div>
// <h1>About us Page</h1>
// {/* <User name={"Sukanya Akuri(FC)"} location={"Hyderabad"} email={"sukanya@namaste.com"}/> */}

// <UserClass name={"Lalli (CC)"} location={"Banglore"} email={"lalli@namaste.com"} />
//         </div>
//     )
    
// }
 export default AboutUs;