import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import axios from "axios";
import egglessIcon from "../assets/veg.png";
import { IndianRupee, Star } from "lucide-react";

const SearchResults = () => {
  const [results, setResults] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const location = useLocation(); // Hook to get the current location (URL)

  const searchQuery = new URLSearchParams(location.search).get("query") || ""; // Get query from URL

  useEffect(() => {
    const fetchSearchResults = async () => {
      if (!searchQuery.trim()) return; // Prevent search if no query
      try {
        const response = await axios.get(
          `http://localhost:4000/api/v1/cakes/search?query=${searchQuery}`
        );
        setResults(response.data.cakes || response.data || []);
      } catch (error) {
        console.error("Error fetching search results:", error.message);
      }
    };

    fetchSearchResults();
  }, [searchQuery]); // Re-run when the searchQuery changes

  const toggleFavorite = (id) => {
    setFavorites((prevFavorites) =>
      prevFavorites.includes(id)
        ? prevFavorites.filter((favId) => favId !== id)
        : [...prevFavorites, id]
    );
  };

  return (
    <div className="max-w-screen-2xl mx-auto px-4 py-8 mt-28">
      {results.length === 0 ? (
        <p className="text-center col-span-4 text-gray-500">No cakes found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {results.map((cake) => (
            <div
              key={cake._id}
              className="bg-white p-4 sm:p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 transform hover:scale-105 relative"
            >
              {/* Favorite Button */}
              <button
                className="absolute top-3 right-3 text-gray-500 hover:text-red-500"
                onClick={() => toggleFavorite(cake._id)}
              >
                <FaHeart className={favorites.includes(cake._id) ? "text-red-500" : "text-gray-400"} />
              </button>

              {/* Cake Image */}
              <Link to={`/Cake/${cake._id}`} className="block">
                <img
                  src={`http://localhost:4000/${cake.image?.replace(/\\/g, "/")}`}
                  alt={cake.cakeName || "Cake Image"}
                  className="w-full h-40 sm:h-48 lg:h-80 object-cover rounded-md mb-4 transition-transform duration-300 hover:scale-110"
                />
              </Link>

              {/* Eggless Icon */}
              <div className="flex items-center mt-2">
                <img src={egglessIcon} alt="Eggless" className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
                <span className="text-xs sm:text-sm text-green-600 font-semibold">Eggless</span>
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

export default SearchResults;
