import { fireEvent, render,screen } from "@testing-library/react"
import { MemoryRouter, Routes, Route } from "react-router-dom";
import RestaurantMenu from "../RestaurantMenu"
import Cart from "../Cart";
import Header from "../Header"
import MOCK_DATAA from "../../utils/menuData.json";
import { Provider } from "react-redux";
import appStore from "../../redux/appStore";
import { act } from "react";

import "@testing-library/jest-dom"
global.fetch=jest.fn(()=>
    Promise.resolve({
        json: ()=>Promise.resolve(MOCK_DATAA)
    })
    );

it("should load restaurant menu componant",async()=>{
await act(async()=>{
render(
    <Provider store={appStore}>
        <MemoryRouter initialEntries={["/restaurant/6372"]}>
            <Routes>
                <Route
                    path="/restaurant/:resId"
                    element={
                         <>
                        <Header/>
                    <RestaurantMenu />
                    <Cart/>
                    </>
                }
                />
            </Routes>
        </MemoryRouter>
    </Provider>
);
});


const menuData=screen.getByText("Raja Rani Ruchulu");
fireEvent.click(menuData);
expect(screen.getAllByTestId("foodItems").length).toBe(11);

const addBtns=screen.getAllByRole("button",{name:"ADD +"});
fireEvent.click(addBtns[0]);
expect(screen.getByText("Cart1")).toBeInTheDocument();
fireEvent.click(addBtns[2]);
expect(screen.getByText("Cart2")).toBeInTheDocument();




     // expect(screen.getAllByTestId("foodItems").length).toBe(13);
//     expect(screen.getByText("Cart2")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button",{name:"Clear Items"}));

    expect(screen.getAllByTestId("foodItems").length).toBe(11);

    expect(screen.getByText("Your Cart is Empty")).toBeInTheDocument();
});