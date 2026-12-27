import { render, screen } from "@testing-library/react"
import RestaurantCard from "../RestaurantCard"
import {withPromotedLabel} from "../RestaurantCard";
import MOCK_DATA from "../mocks/resCardMock.json"
import "@testing-library/jest-dom"
describe("Restaurant Card Componet Testins",()=>{

   beforeAll(()=>{
     // console.log("Before All");
   })

   beforeEach(()=>{
    //  console.log("Before Each");
   })
   it("should render the restaurant component with props data",()=>{
render(<RestaurantCard resData={MOCK_DATA}/>)
const resName=screen.getByText("Lucky Multicuisine Restaurant");
expect(resName).toBeInTheDocument();

   })


//HIGHER ORDER COMPONENT
    it("should render the restaurant component with promoted label",()=>{
        const WithPromotedLabel=withPromotedLabel(RestaurantCard);
render(<WithPromotedLabel resData={MOCK_DATA}/>);

const withlabel=screen.getByText("Promoted");

expect(withlabel).toBeInTheDocument();

   })
})