import React, { useContext, useState } from "react";
import { Contex } from "../index";
import axios from "axios";
import { toast } from "react-toastify";

const ForgotPassword = () => {
  const { isAuthenticated } = useContext(Contex);
  const [email, setEmail] = useState("");

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    await axios
      .post(
        "http://localhost:4000/api/v1/user/password/forgot",
        { email },
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      )
      .then((res) => {
        toast.success(res.data.message);
      })
      .catch((error) => {
        toast.error(error.response.data.message);
      });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#FAEBD7]">
      <div className="w-full max-w-md p-8 bg-[#6F4E37] rounded-2xl shadow-lg text-white">
        <h2 className="text-3xl font-bold text-center">Forgot Password</h2>
        <p className="text-center mb-4">Enter your email to receive a reset link.</p>
        <form onSubmit={handleForgotPassword} className="flex flex-col space-y-4">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="p-3 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-[#FAEBD7]"
          />
          <button
            type="submit"
            className="w-full p-3 bg-[#FAEBD7] text-[#6F4E37] font-bold rounded-md hover:bg-opacity-90"
          >
            Send Reset Link
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
