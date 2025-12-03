import { useState, useContext, useEffect } from "react";
import { FaBars, FaHeart } from "react-icons/fa";
import { Search, MapPin, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { Contex } from "../index";
import UserIcon from "../screens/UserIcon";
import logo from "../assets/g.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartItemCount, setCartItemCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const location = "Only Anand";
  const navigate = useNavigate();
  const { isAuthenticated, setIsAuthenticated, setUser, user } = useContext(Contex);

  useEffect(() => {
    fetchCartCount();
    fetchWishlistCount();
  
    window.addEventListener("cartUpdated", fetchCartCount);
    window.addEventListener("wishlistUpdated", fetchWishlistCount); // Listen for wishlist update
  
    return () => {
      window.removeEventListener("cartUpdated", fetchCartCount);
      window.removeEventListener("wishlistUpdated", fetchWishlistCount);
    };
  }, [user]); 
   // Ensure that `user` is passed as a dependency to the hook

  const fetchCartCount = async () => {
    if (!user?._id) return;
    try {
      const response = await axios.get(`http://localhost:4000/api/v1/cart/${user._id}`);
      if (response.data.success) {
        setCartItemCount(response.data.cartItems.length);
      }
    } catch (error) {
      console.error("Error fetching cart count:", error);
    }
  };

  const logout = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/v1/user/logout", { withCredentials: true });
      toast.success(res.data.message);
      setUser(null);
      setIsAuthenticated(false);
      setCartItemCount(0);
    } catch (err) {
      toast.error(err.response?.data?.message || "Logout failed");
      console.error(err);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== "") {
      navigate(`/SearchResults?query=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
      if (menuOpen) setMenuOpen(false);
    }
  };

  const fetchWishlistCount = async () => {
    if (!user?._id) return;
    try {
      const response = await axios.get(`http://localhost:4000/api/v1/wishlist/${user._id}`);
      if (response.data.cakes) {
        setWishlistCount(response.data.cakes.length);
      }
    } catch (error) {
      console.error("Error fetching wishlist count:", error);
    }
  };


  return (
    <div>
      <nav className="bg-[#DCAB6B] shadow-md top-0 w-full fixed left-0 z-50">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3">
            <div className="flex-shrink-0">
              <a href="/">
                <img src={logo} alt="Logo" className="h-12 w-auto"/>
              </a>
            </div>

            {/* Desktop Search */}
            <form onSubmit={handleSearch} className="hidden md:flex items-center w-full max-w-md border rounded-full px-4 py-2 bg-gray-100">
              <input
                type="text"
                placeholder="Search cakes"
                className="w-full bg-transparent outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)} 
              />
              <button type="submit">
                <Search className="text-gray-500" size={20}/>
              </button>
            </form>

            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="md:flex items-center space-x-2 bg-gray-100 px-2 py-1 rounded-md cursor-pointer text-xs sm:text-sm">
                <span className="flex items-center space-x-1">
                  <img src="https://flagcdn.com/w40/in.png" alt="India Flag" className="h-3 w-5 sm:h-4 sm:w-6" />
                  <span className="font-semibold">IND</span>
                </span>
                <span className="flex items-center space-x-1 text-gray-600">
                  <MapPin size={14} />
                  <span>Deliver in {location}</span>
                </span>
              </div>
              
              {/* Wishlist Icon */}
              <div className="relative cursor-pointer" onClick={() => navigate("/wishlist")}>
                <FaHeart className="text-[#5C4033]" size={22} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full px-1">
                    {wishlistCount}
                  </span>
                )}
              </div>

              {/* User Icon */}
              <UserIcon className="text-[#5C4033] cursor-pointer" size={24} isAuthenticated={isAuthenticated} />

              {/* Shopping Cart */}
              <div className="relative" onClick={() => navigate("/Cart")}>
                <ShoppingCart className="text-[#5C4033] cursor-pointer" size={24} />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs font-bold rounded-full px-1">
                    {cartItemCount}
                  </span>
                )}
              </div>

              <button className="sm:hidden text-gray-600 focus:outline-none" onClick={() => setMenuOpen(!menuOpen)}>
                <FaBars size={22} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Desktop Navbar Links */}
      <div className="bg-[#6A381F] py-3 fixed top-[75px] w-full z-40 hidden sm:block shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-4 sm:space-x-6 text-sm">
            <a href="/" className="text-white hover:text-blue-500 no-underline">Home</a>
            <a href="/about" className="text-white hover:text-blue-500 no-underline">About</a>
            <a href="/Allcakes" className="text-white hover:text-blue-500 no-underline">All Cakes</a>
            <a href="/HelpPage" className="text-white hover:text-blue-500 no-underline">Help</a>
            <a href="/Gallary" className="text-white hover:text-blue-500 no-underline">Gallery</a>
            <a href="/ContactUsPage" className="text-white hover:text-blue-500 no-underline">Contact Us</a>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="sm:hidden bg-[#6A381F] py-4 fixed top-[60px] w-full z-40 shadow-md mt-4">
          <ul className="space-y-3 text-center text-sm">
            <li>
              <form onSubmit={handleSearch} className="flex items-center w-full max-w-md border rounded-full px-4 py-2 bg-gray-100 mx-auto">
                <input
                  type="text"
                  placeholder="Search cakes"
                  className="w-full bg-transparent outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit">
                  <Search className="text-gray-500" size={20} />
                </button>
              </form>
            </li>
            <li><a href="/" className="text-white hover:text-blue-500 no-underline">Home</a></li>
            <li><a href="/about" className="text-white hover:text-blue-500 no-underline">About</a></li>
            <li><a href="/Allcakes" className="text-white hover:text-blue-500 no-underline">All Cakes</a></li>
            <li><a href="/HelpPage" className="text-white hover:text-blue-500 no-underline">Help</a></li>
            <li><a href="/Gallary" className="text-white hover:text-blue-500 no-underline">Gallery</a></li>
            <li><a href="/ContactUsPage" className="text-white hover:text-blue-500 no-underline">Contact Us</a></li>
          </ul>
        </div>
      )}
    </div>
  );
}
