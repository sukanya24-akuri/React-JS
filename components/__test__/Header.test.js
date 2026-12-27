import { fireEvent, render, screen } from "@testing-library/react";
import Header from "../Header";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import appStore from "../../redux/appStore";
import "@testing-library/jest-dom";

describe("Header Component Testing",()=>{
    it("should render with the login button",()=>{
render(
    //<Link> tag is from react-dom
    <BrowserRouter future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
    }}>
// in header Component we have Selector which is come from redux so jest-testing doesn't know about redux so need to provide..we have to provide store to header Component
    <Provider store={appStore}>
<Header/>
    </Provider>
    </BrowserRouter>

);
const loginButton=screen.getByRole("button",{name:"Login"});
expect(loginButton).toBeInTheDocument();
    });


      it("should render with cart item",()=>{
render(
    //<Link> tag is from react-dom
    <BrowserRouter future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
    }}>
// in header Component we have Selector which is come from redux so jest-testing doesn't know about redux so need to provide..we have to provide store to header Component
    <Provider store={appStore}>
<Header/>
    </Provider>
    </BrowserRouter>

);
const cartItems=screen.getByText(/Cart/)
expect(cartItems).toBeInTheDocument();
    });


       it("should render with cart item Zero",()=>{
render(
    //<Link> tag is from react-dom
    <BrowserRouter future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
    }}>
// in header Component we have Selector which is come from redux so jest-testing doesn't know about redux so need to provide..we have to provide store to header Component
    <Provider store={appStore}>
<Header/>
    </Provider>
    </BrowserRouter>

);
const cartItems=screen.getByText("Cart0")
expect(cartItems).toBeInTheDocument();
    });



     it("should change to login button to logout",()=>{
render(
    //<Link> tag is from react-dom
    <BrowserRouter future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
    }}>
// in header Component we have Selector which is come from redux so jest-testing doesn't know about redux so need to provide..we have to provide store to header Component
    <Provider store={appStore}>
<Header/>
    </Provider>
    </BrowserRouter>

);
const loginButton=screen.getByRole("button",{name:"Login"});

fireEvent.click(loginButton);
const logoutButtom=screen.getByText("Logout");
expect(logoutButtom).toBeInTheDocument();
    });


     


});
