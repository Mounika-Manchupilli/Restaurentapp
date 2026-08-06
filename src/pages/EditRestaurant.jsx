import { useEffect } from "react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import api from "../services/api";


function EditRestaurant() {


 const { id } = useParams();


 const navigate = useNavigate();


 const [formData, setFormData] =
   useState({

     name: "",

     location: "",

     cuisine: "",

     image: "",

     description: ""

   });



 useEffect(() => {

   getRestaurant();

 }, []);



 async function getRestaurant() {


   const response =

     await api.get(

       `/restaurants/${id}`

     );


   setFormData(response.data);

 }



 function handleChange(e) {


   setFormData({

     ...formData,

     [e.target.name]: e.target.value

   });


 }



 async function handleSubmit(e) {


   e.preventDefault();


   await api.put(

     `/restaurants/${id}`,

     formData

   );


   navigate("/restaurants");


 }



 return (

<div className="form-container">

   <form onSubmit={handleSubmit}>


     <input

       type="text"

       name="name"

       value={formData.name}

       onChange={handleChange}

     />


     <input

       type="text"

       name="location"

       value={formData.location}

       onChange={handleChange}

     />


     <input

       type="text"

       name="cuisine"

       value={formData.cuisine}

       onChange={handleChange}

     />


     <input

       type="text"

       name="image"

       value={formData.image}

       onChange={handleChange}

     />


     <textarea

       name="description"

       value={formData.description}

       onChange={handleChange}

     />


     <button className="submit-btn">

       Update Restaurant

     </button>


   </form>

</div>

 );

}


export default EditRestaurant;