import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import RestaurantCard from "../components/RestaurantCard";

function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cuisine, setCuisine] = useState("All");
  const [sort, setSort] = useState("");

  useEffect(() => {
    getRestaurants();
  }, []);

  async function getRestaurants() {
    try {
      const response = await api.get("/restaurants");
      // FIX 1: Handle backend response structure variations
      const data = Array.isArray(response.data)
        ? response.data
        : response.data?.restaurants || [];
      
      setRestaurants(data);
    } catch (error) {
      console.log("Error fetching restaurants:", error);
    }
  }

  async function deleteRestaurant(id) {
    try {
      await api.delete(`/restaurants/${id}`);
      setRestaurants(
        restaurants.filter((restaurant) => (restaurant.id || restaurant._id) !== id)
      );
    } catch (error) {
      console.log("Error deleting restaurant:", error);
    }
  }

  const filteredRestaurants = restaurants.filter((restaurant) => {
    // FIX 2: Handle missing/undefined properties safely
    const name = restaurant.name || "";
    const resCategory = restaurant.category || "";
    const resCuisine = restaurant.cuisine || "";

    const searchMatch = name
      .toLowerCase()
      .includes(search.toLowerCase());

    const categoryMatch =
      category === "All" || resCategory === category;

    const cuisineMatch =
      cuisine === "All" || resCuisine === cuisine;

    return searchMatch && categoryMatch && cuisineMatch;
  });

  let finalRestaurants = [...filteredRestaurants];

  if (sort === "high") {
    finalRestaurants.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  if (sort === "low") {
    finalRestaurants.sort((a, b) => (a.rating || 0) - (b.rating || 0));
  }

  return (
    <>
      <h1>Popular Restaurants</h1>

      <Link to="/add-restaurant">Add Restaurant</Link>

      <div className="filters">
        <input
          type="text"
          placeholder="Search Restaurant"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>All</option>
          <option>Family Restaurant</option>
          <option>Fast Food</option>
          <option>Fine Dining</option>
        </select>

        <select
          value={cuisine}
          onChange={(e) => setCuisine(e.target.value)}
        >
          <option>All</option>
          <option>Indian</option>
          <option>Chinese</option>
          <option>Italian</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Select</option>
          <option value="high">Rating High To Low</option>
          <option value="low">Rating Low To High</option>
        </select>
      </div>

      <div className="restaurants">
        {/* FIX 3: Fallback for ID and empty list message */}
        {finalRestaurants.length > 0 ? (
          finalRestaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id || restaurant._id}
              restaurant={restaurant}
              onDelete={deleteRestaurant}
            />
          ))
        ) : (
          <p>No restaurants found.</p>
        )}
      </div>
    </>
  );
}

export default Restaurants;