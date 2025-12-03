import React, { useState, useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Contex } from "../index"; // adjust path if needed

const ContactUs = () => {
  const { user } = useContext(Contex); // get user from context
  const [formData, setFormData] = useState({ email: "", name: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!formData.email || !formData.name || !formData.message) {
      toast.error("All fields required");
      setLoading(false);
      return;
    }

    if (!user?._id) {
      toast.error("Please login to send a message.");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post("http://localhost:4000/api/v1/contact", {
        ...formData,
        userId: user._id,
      });

      toast.success(response.data.message);
      setFormData({ email: "", name: "", message: "" });
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 mt-28">
      <div className="max-w-4xl mx-auto text-center border border-[#8B5E3C] rounded-lg p-8">
        <h2 className="text-3xl font-bold text-[#6F4E37] mb-3">📞 Contact Us</h2>
        <p className="text-[#8B5E3C] mb-6">Any questions or remarks? Just write us a message!</p>

        <form onSubmit={handleSubmit}>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter a valid email address"
              className="p-3 border border-[#8B5E3C] rounded-lg w-full md:w-1/2 focus:ring-2 focus:ring-[#6F4E37] bg-white"
            />
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your Name"
              className="p-3 border border-[#8B5E3C] rounded-lg w-full md:w-1/2 focus:ring-2 focus:ring-[#6F4E37] bg-white"
            />
          </div>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Enter your message"
            className="p-3 border border-[#8B5E3C] rounded-lg w-full mt-4 focus:ring-2 focus:ring-[#6F4E37] bg-white"
            rows="4"
          ></textarea>
          <button
            type="submit"
            disabled={loading}
            className={`mt-6 px-6 py-3 border border-[#8B5E3C] text-[#6F4E37] font-semibold rounded-lg shadow-md transition-transform transform hover:scale-105 ${
              loading
                ? "bg-[#6F4E37] text-white cursor-not-allowed"
                : "hover:bg-[#6F4E3C] hover:text-white"
            }`}
          >
            {loading ? "Sending..." : "✉️ SUBMIT"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactUs;
