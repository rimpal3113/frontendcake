import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import axios from "axios";
import { Contex } from "../index"; // Import global context
import egglessIcon from "../assets/veg.png";
import { IndianRupee, Star } from "lucide-react";

const Birthdaycake = () => {
  const { user } = useContext(Contex);
  const [favorites, setFavorites] = useState([]);
  const [birthdayCakes, setBirthdayCakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCakes = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(
          "http://localhost:4000/api/v1/cakes/category/Birthday%20cake"
        );

        console.log("API Response:", response.data); // Debugging log

        if (response.data && Array.isArray(response.data)) {
          setBirthdayCakes(response.data);
        } else {
          setBirthdayCakes([]); // Avoid undefined errors
        }
      } catch (error) {
        setError("Failed to fetch cakes. Please try again.");
        console.error("Error fetching cakes:", error.message);
      } finally {
        setLoading(false);
      }
    };

    const fetchWishlist = async () => {
      if (!user?._id) return;
      try {
        const response = await axios.get(
          `http://localhost:4000/api/v1/wishlist/${user._id}`
        );

        console.log("Wishlist Response:", response.data); // Debugging log

        if (response.data && Array.isArray(response.data.cakes)) {
          setFavorites(response.data.cakes.map((cake) => cake._id));
        }
      } catch (error) {
        console.error("Error fetching wishlist:", error.message);
      }
    };

    fetchCakes();
    if (user) {
      fetchWishlist();
    }
  }, [user]);

  const toggleFavorite = async (cakeId) => {
    if (!user?._id) {
      alert("Please log in to save favorites");
      return;
    }
  
    try {
      await axios.post("http://localhost:4000/api/v1/wishlist/toggle", {
        userId: user._id,
        cakeId,
      });
  
      setFavorites((prevFavorites) =>
        prevFavorites.includes(cakeId)
          ? prevFavorites.filter((favId) => favId !== cakeId)
          : [...prevFavorites, cakeId]
      );
  
      // Dispatch event to update wishlist count in Navbar
      window.dispatchEvent(new Event("wishlistUpdated"));
    } catch (error) {
      console.error("Error updating wishlist:", error.message);
    }
  };
  

  if (loading) {
    return <p className="text-center text-gray-500">Loading cakes...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  return (
    <div className="max-w-screen-2xl mx-auto px-4 py-8 mt-28">

      {birthdayCakes.length === 0 ? (
        <p className="text-center text-gray-500">No cakes available</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {birthdayCakes.map((cake) => (
            <div
              key={cake._id}
              className="bg-white p-4 sm:p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 transform hover:scale-105 relative"
            >
              {/* Favorite Button */}
              <button
                className="absolute top-3 right-3 text-gray-500 hover:text-red-500"
                onClick={() => toggleFavorite(cake._id)}
              >
                <FaHeart
                  className={`text-lg ${
                    favorites.includes(cake._id) ? "text-red-500" : "text-gray-400"
                  }`}
                />
              </button>

              {/* Cake Image */}
              <Link to={`/Cake/${cake._id}`} className="block">
                <img
                  src={`http://localhost:4000/${cake.image?.replace(/\\/g, "/")}`}
                  alt={cake.cakeName || "Cake Image"}
                  className="w-full h-40 sm:h-48 lg:h-80 object-cover rounded-md mb-4 transition-transform duration-300 hover:scale-110"
                />
              </Link>

              {/* Eggless Label */}
              <div className="flex items-center mt-2">
                <img
                  src={egglessIcon}
                  alt="Eggless"
                  className="w-5 h-5 sm:w-6 sm:h-6 mr-2"
                />
                <span className="text-xs sm:text-sm text-green-600 font-semibold">
                  Eggless
                </span>
              </div>

              {/* Cake Name */}
              <h3 className="text-sm sm:text-lg font-semibold mt-2 text-[#6A381F]">
                {cake.cakeName || "Unknown Cake"}
              </h3>

              {/* Price */}
              <p className="text-xs sm:text-sm font-semibold mt-2 text-gray-700 flex items-center gap-1">
                <IndianRupee size={14} className="text-gray-700" /> {cake.price || "N/A"}
              </p>

              {/* Rating */}
              <div className="flex items-center mt-2 text-green-600 font-semibold text-sm">
                <Star size={14} className="text-green-600" /> {cake.rating || "4.5"}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Birthdaycake;
