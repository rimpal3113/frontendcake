import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaBox, FaSignOutAlt, FaEdit } from "react-icons/fa";
import { toast } from "react-toastify";
import axios from "axios";
import { Contex } from "../index";

const UserIcon = ({ isAuthenticated }) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const { user, setIsAuthenticated, setUser } = useContext(Contex);
  let timeoutId;

  const handleClick = () => {
    if (!isAuthenticated) {
      navigate("/auth");
    } else {
      setIsOpen(!isOpen);
    }
  };

  const logout = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/v1/user/logout", {
        withCredentials: true,
      });
      toast.success(res.data.message);
      setUser(null);
      setIsAuthenticated(false);
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Logout failed");
      console.error(err);
    }
  };

  const handleMouseEnter = () => {
    clearTimeout(timeoutId);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutId = setTimeout(() => {
      setIsOpen(false);
    }, 800);
  };

  return (
    <div
      className="relative z-50"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <FaUser
        className="text-[#5C4033] hover:text-[#A47148] transition duration-300 cursor-pointer"
        size={24}
        onClick={handleClick}
      />

      {isAuthenticated && isOpen && (
        <div className="absolute right-0 mt-3 w-72 bg-white border border-[#E6D3C4] shadow-xl rounded-xl p-4">
          {user && (
            <div className="border-b border-[#E6D3C4] pb-3 mb-3">
              <p className="font-semibold text-[#5C4033]">{user.name}</p>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          )}

          <button
            onClick={() => navigate("/profile")}
            className="flex items-center gap-2 text-[#A47148] hover:text-white hover:bg-[#A47148] w-full p-2 rounded-md transition font-medium"
          >
            <FaEdit />
            <span>Edit Profile</span>
          </button>

          <ul className="space-y-2 mt-3 text-[#5C4033]">
            <li
              onClick={() => navigate("/OrderSummary")}
              className="flex items-center gap-2 p-2 rounded-md hover:bg-[#F5EBDD] cursor-pointer transition"
            >
              <FaBox />
              <span>My Orders</span>
            </li>

            <li
              onClick={logout}
              className="flex items-center gap-2 p-2 rounded-md text-red-500 hover:bg-red-100 cursor-pointer transition"
            >
              <FaSignOutAlt />
              <span>Logout</span>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default UserIcon;
