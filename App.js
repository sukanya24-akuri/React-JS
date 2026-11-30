import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";

import Header from "./components/Header";
import Body from "./components/Body";
import { createBrowserRouter, RouterProvider,Outlet } from "react-router-dom";
import AboutUs from "./components/AboutUs";
import Contact from "./components/Contact";
import Error from "./components/Error";
import Shimmer from "./components/Shimmer";
import RestaurantMenu from "./components/RestaurantMenu";
//import Grocery from "./components/Grocery";
/**
 *
 * Header
 *  --logo
 *  --nav items
 * Body
 * -- restaurant container
 * --restaurant card
 *  --logo
 * -res name,cusine,starts,delivery time
 */
//lazy Loading,chunking,dymanic loading,ondemand loading

const Grocery = lazy(()=>import("./components/Grocery"));
const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Outlet />
    </div>
  );
};
const router = createBrowserRouter([
  {
  path: "/",
  element: <AppLayout />,
  children: [
    {
      path: "/",
      element: <Body />,
    },
    {
      path: "/about",
      element: <AboutUs />,
    },
    {
      path: "/grocery",
      element:<Suspense fallback={<h1>Loading...</h1>}><Grocery/></Suspense>,
    },
    {
      path: "/contact",
      element: <Contact />,
    },
    {
      path:"/restaurant/:resId",
      element:<RestaurantMenu/>,
    },
  ],
  errorElement:<Error/>
}
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={router} />);
