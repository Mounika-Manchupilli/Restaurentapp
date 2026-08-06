import {
  useDispatch,
  useSelector
} from "react-redux";

import {
  addFavorite
} from "../features/favoriteSlice";


function Home() {


  const dispatch = useDispatch();


  const restaurants = useSelector(
  state => state.restaurants || []
);



  return (


    <div className="home-container">



      <h1 className="page-title">

        Popular Restaurants

      </h1>



      {

        restaurants.length === 0 ? (


          <div className="empty-favorites">


            <h2>

              No Restaurants Available

            </h2>


            <p>

              Add restaurants from the

              Restaurants page.

            </p>


          </div>


        ) : (



          <div className="favorites-grid">



            {

              restaurants.map(restaurant => (



                <div

                  key={restaurant.id}

                  className="favorite-card"

                >



                  <img

                    src={restaurant.image}

                    alt={restaurant.name}

                  />



                  <div className="favorite-content">



                    <h2>

                      {restaurant.name}

                    </h2>



                    <p>

                      📍 {restaurant.location}

                    </p>



                    <p>

                      🍽️ {restaurant.cuisine}

                    </p>



                    <p>

                      ⭐ {restaurant.rating}

                    </p>



                    <button

                      onClick={() =>

                        dispatch(

                          addFavorite(

                            restaurant

                          )

                        )

                      }

                    >

                      Add to Favorite

                    </button>



                  </div>



                </div>



              ))

            }



          </div>


        )

      }



    </div>


  );

}


export default Home;