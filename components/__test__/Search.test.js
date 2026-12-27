const { render, screen, fireEvent } = require("@testing-library/react");
import { BrowserRouter } from "react-router-dom";
import Body from "../Body";
import MOCK_DATA from "../mocks/mockRestaurantList.json";
import { act } from "react";
import "@testing-library/jest-dom"

//fetch fun exactly simiar to useEffect
global.fetch=jest.fn(()=>{
     return Promise.resolve({
        json:()=>{
            return Promise.resolve(MOCK_DATA);//which is there in api
        }
     })
})




describe("Search Filter Testing",()=>{

//     it("should render the body component with search filter",async()=>{
//      await act(async()=>
//         render(
//         <BrowserRouter future={{
//         v7_startTransition: true,
//         v7_relativeSplatPath: true
//     }}>  
//         <Body/>
//         </BrowserRouter>
  
    
//     ));
//     const totalCards=screen.getAllByTestId("resCard");
//     console.log(totalCards.length);
// expect(totalCards.length).toBe(8);
//     const searchButton=screen.getByRole("button",{name:/search/});
//     const searchInput=screen.getByTestId("searchInput");
//    fireEvent.change(searchInput,{target:{value:"Biryani"}});
//    fireEvent.click(searchButton);

//     const filteredCards =  screen.getAllByTestId("resCard");

//      expect(filteredCards.length).toBe(2);
//     })


     it("should render the body component with top restarrant filter",async()=>{
     await act(async()=>
        render(
        <BrowserRouter future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
    }}>  
        <Body/>
        </BrowserRouter>
  
    
    ));
    const totalCards=screen.getAllByTestId("resCard");
    console.log(totalCards.length);
expect(totalCards.length).toBe(8);
     const topRated=screen.getByRole("button",{name:"Top Rated Restaurants"});
     fireEvent.click(topRated);
     
     const filterCards=screen.getAllByTestId("resCard");
     console.log(filterCards.length);
    // expect(filterCards.length)

    })
    
});