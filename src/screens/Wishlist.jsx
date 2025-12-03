import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaTrash } from "react-icons/fa";
import axios from "axios";
import { Contex } from "../index";
import egglessIcon from "../assets/veg.png";
import { IndianRupee, Star } from "lucide-react";
import { toast } from "react-toastify";

const Wishlist = () => {
  const { user } = useContext(Contex);
  const [wishlistCakes, setWishlistCakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user?._id) return; // Ensure user is logged in

    const fetchWishlist = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(
          `http://localhost:4000/api/v1/wishlist/${user._id}`
        );

        const cakes = response.data?.cakes || [];
        setWishlistCakes(cakes);
      } catch (error) {
        setError("Failed to fetch wishlist. Please try again.");
        console.error("Error fetching wishlist:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, [user]);

  const handleDeleteWishlist = async () => {
    if (!user?._id) return;

    try {
      await axios.delete(`http://localhost:4000/api/v1/wishlist/${user._id}`);
      setWishlistCakes([]); // Clear wishlist in state
      toast.success("Wishlist deleted successfully!");
    } catch (error) {
      toast.error("Failed to delete wishlist. Try again!");
      console.error("Error deleting wishlist:", error.message);
    }
  };

  if (!user) {
    return <p className="text-center text-red-500 mt-28">Please log in to view your wishlist.</p>;
  }

  if (loading) {
    return <p className="text-center text-gray-500 mt-28">Loading wishlist...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 mt-28">{error}</p>;
  }

  return (
    <div className="max-w-screen-2xl mx-auto px-4 py-8 mt-28">
      <h2 className="text-3xl font-bold text-center text-[#6A381F] mb-8">
        Your Wishlist ❤️
      </h2>

      {wishlistCakes.length === 0 ? (
        <p className="text-center col-span-4 text-gray-500">
          No cakes in your wishlist.
        </p>
      ) : (
        <>
          {/* Delete Wishlist Button */}
          <div className="flex justify-end mb-4">
            <button
              onClick={handleDeleteWishlist}
              className="bg-red-500 text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-red-600 transition"
            >
              <FaTrash /> Delete Wishlist
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            {wishlistCakes.map((cake) => (
              <div
                key={cake._id}
                className="bg-white p-4 sm:p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 transform hover:scale-105 relative"
              >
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
                  <IndianRupee size={14} className="text-gray-700" />{" "}
                  {cake.price || "N/A"}
                </p>

                {/* Rating */}
                <div className="flex items-center mt-2 text-green-600 font-semibold text-sm">
                  <Star size={14} className="text-green-600" />{" "}
                  {cake.rating || "4.5"}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Wishlist;
