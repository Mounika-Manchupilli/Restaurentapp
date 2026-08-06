import { Routes, Route } from "react-router-dom";


import AddRestaurant from "../pages/AddRestaurant";

import EditRestaurant from "../pages/EditRestaurant";

import Register from "../pages/Register";

import Login from "../pages/Login";

import Logout from "../pages/Logout";

import ProtectedRoute from "./ProtectedRoute";


import Home from "../pages/Home";

import Restaurants from "../pages/Restaurants";

import RestaurantDetails from "../pages/RestaurantDetails";

import Favorites from "../pages/Favorites";



function AppRoutes() {


 return (


   <Routes>



     <Route

       path="/"

       element={<Home />}

     />



     <Route

       path="/restaurants"

       element={<Restaurants />}

     />



     <Route

       path="/restaurants/:id"

       element={<RestaurantDetails />}

     />



     <Route

       path="/add-restaurant"

       element={

         <ProtectedRoute>

           <AddRestaurant />

         </ProtectedRoute>

       }

     />



     <Route

       path="/edit-restaurant/:id"

       element={

         <ProtectedRoute>

           <EditRestaurant />

         </ProtectedRoute>

       }

     />



     <Route

       path="/register"

       element={<Register />}

     />



     <Route

       path="/login"

       element={<Login />}

     />



     <Route

       path="/logout"

       element={<Logout />}

     />



     <Route

       path="/favs"

       element={<Favorites />}

     />



   </Routes>


 );


}


export default AppRoutes;