import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Contex } from "../index";
import axios from 'axios';
import { toast } from 'react-toastify';
import { motion } from "framer-motion";

const Profile = () => {
  const { user } = useContext(Contex);
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "",
    mobile: "",
    email: "",
  });

  useEffect(() => {
    if (!user) {
      navigate("/");
    } else {
      setProfile({
        name: user.name || "",
        mobile: user.phone || "",
        email: user.email || "",
      });
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put('http://localhost:4000/api/v1/user/profile', {
        userId: user._id,
        name: profile.name,
        phone: profile.mobile,
        email: profile.email,
      }, { withCredentials: true });

      if (response.data) {
        setIsEditing(false);
        toast.success(response.data.message);
      }
    } catch (error) {
      toast.error('Failed to update profile');
      console.error(error);
    }
  };

  if (!user) return null;

  return (
    <div className="p-6 max-w-3xl mx-auto mt-36 bg-gradient-to-b from-[#E4C9B4] to-[#8B5E3C] shadow-lg rounded-xl">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full p-6 bg-[#F4E1D2] rounded-lg"
      >
        <h2 className="text-2xl font-bold mb-4 text-[#8B5E3C]">Profile Details</h2>

        {!isEditing ? (
          <div>
            <p className="mb-2"><strong>Name:</strong> {profile.name}</p>
            <p className="mb-2"><strong>Mobile:</strong> {profile.mobile}</p>
            <p className="mb-4"><strong>Email:</strong> {profile.email}</p>

            <button 
              onClick={() => setIsEditing(true)} 
              className="px-4 py-2 bg-[#8B5E3C] text-white rounded-lg hover:bg-[#6D4832]">
              Edit Profile
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input 
              type="text" name="name" value={profile.name} onChange={handleChange} 
              className="border border-[#8B5E3C] p-2 w-full rounded focus:ring focus:ring-[#8B5E3C]"
            />

            <input 
              type="text" name="mobile" value={profile.mobile} onChange={handleChange} 
              className="border border-[#8B5E3C] p-2 w-full rounded focus:ring focus:ring-[#8B5E3C]"
            />

            <input 
              type="email" name="email" value={profile.email} disabled 
              className="border border-[#8B5E3C] p-2 w-full rounded bg-gray-200"
            />

            <button type="submit" className="mt-4 px-4 py-2 bg-[#8B5E3C] text-white rounded-lg hover:bg-[#6D4832]">
              Update Profile
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
};

export default Profile;
