import { useParams } from "react-router-dom";

import { useEffect, useState } from "react";

import api from "../services/api";


function RestaurantDetails() {


 const { id } = useParams();



 const [restaurant, setRestaurant] =

   useState(null);



 useEffect(() => {

   getRestaurant();

 }, []);



 async function getRestaurant() {


   try {


     const response = await api.get(

       `/restaurants/${id}`

     );


     setRestaurant(response.data);



   } catch (error) {


     console.log(error);


   }


 }



 if (!restaurant) {


   return <h2>Loading...</h2>;


 }



 return (


   <div className="details">


     <img

       src={restaurant.image}

       alt={restaurant.name}

     />



     <h1>

       {restaurant.name}

     </h1>



     <p>

       {restaurant.description}

     </p>



     <h3>Location</h3>

     <p>

       {restaurant.location}

     </p>



     <h3>Cuisine Type</h3>

     <p>

       {restaurant.cuisine}

     </p>



     <h3>Restaurant Category</h3>

     <p>

       {restaurant.category}

     </p>



     <h3>Opening Hours</h3>

     <p>

       {restaurant.openingHours}

     </p>



     <h3>Contact Number</h3>

     <p>

       {restaurant.phone}

     </p>



     <h3>Average Cost</h3>

     <p>

       ₹ {restaurant.price}

     </p>



     <h3>Rating</h3>

     <p>

       ⭐ {restaurant.rating}

     </p>



     <h3>Special Dishes</h3>


     {

       restaurant.specialDishes &&

       <ul>

         {

           restaurant.specialDishes.map(

             (dish, index) => (

               <li key={index}>

                 {dish}

               </li>

             )

           )

         }

       </ul>

     }



   </div>


 );


}


export default RestaurantDetails;