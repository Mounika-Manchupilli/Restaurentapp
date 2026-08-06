import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function AddRestaurant() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    category: "",
    priceRange: "",
    cuisine: "",
    image: "",
    description: "",
    openingHours: "",
    rating: "",
    averageCost: "",
    currency: "INR",
    famousFor: "",
    contact: "",
    address: "",
    menu: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const restaurantData = {
        ...formData,
        rating: Number(formData.rating),
        averageCost: Number(formData.averageCost),
        menu: formData.menu
          .split(",")
          .map((item) => item.trim())
          .filter((item) => item !== "")
      };

      await api.post("/restaurants", restaurantData);

      alert("Restaurant Added Successfully!");
      navigate("/restaurants");
    } catch (error) {
      console.error("Error adding restaurant:", error);
      alert("Failed to add restaurant.");
    }
  }

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Restaurant Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="priceRange"
          placeholder="Price Range (Low/Medium/High)"
          value={formData.priceRange}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="cuisine"
          placeholder="Cuisine"
          value={formData.cuisine}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="openingHours"
          placeholder="Opening Hours"
          value={formData.openingHours}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          step="0.1"
          name="rating"
          placeholder="Rating"
          value={formData.rating}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="averageCost"
          placeholder="Average Cost"
          value={formData.averageCost}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="currency"
          placeholder="Currency"
          value={formData.currency}
          onChange={handleChange}
        />

        <input
          type="text"
          name="famousFor"
          placeholder="Famous For"
          value={formData.famousFor}
          onChange={handleChange}
        />

        <input
          type="text"
          name="contact"
          placeholder="Contact"
          value={formData.contact}
          onChange={handleChange}
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
        />

        <textarea
          name="menu"
          placeholder="Menu (comma separated)"
          value={formData.menu}
          onChange={handleChange}
        />

        <button type="submit" className="submit-btn">
          Add Restaurant
        </button>

      </form>
    </div>
  );
}

export default AddRestaurant;