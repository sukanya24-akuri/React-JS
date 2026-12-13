import React from "react";
import UserContext from "../utils/UserContext";

class UserClass extends React.Component
{
    constructor(props)
    {
        console.log("child constructor")
        super(props);
        this.state={
            userInfo:{
                name:"Default",
                location:"Default",
                
            },
    }
    
    }
   async componentDidMount()
    {
        const data=await fetch("https://api.github.com/users/sukanya24-akuri");
        const json= await data.json();
       
        this.setState({
            userInfo:json,
        });
        //  console.log(json);
       this.timer= setInterval(()=>{
         // console.log( "Namaste React")
        },1000);
    }
    componentDidUpdate()
    {
        
      //  console.log("componentDid Update");
    }
    componentWillUnmount()
    {
        clearInterval(this.timer);
      // console.log("componenet UnMounting");
    }
 render(){
    console.log("child render")
    const {name,created_at,avatar_url,bio}=this.state.userInfo;
   
return(
        <div className="user-card">
           <img src={avatar_url}></img>
            <h1>Name: {name}</h1>
            <h2>Created At: {created_at}</h2>
           <h2>Bio: {bio}</h2>
        
        </div>
    );
 }
}
export default UserClass;