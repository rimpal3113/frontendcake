import React, { useContext, useState } from "react";
import "../styles/Auth.css";
import { Contex } from "../index";
import { Navigate } from "react-router-dom";
import Login from "../components/Login";
import Register from "../components/Register";

const Auth = () => {
  const { isAuthenticated } = useContext(Contex);
  const [isLogin, setIsLogin] = useState(true);
  if (isAuthenticated) {
    return <Navigate to="/" />

  }
  return (
    <>
      <div className="auth-page mt-10">
        <div className="auth-container">
          <div className="auth-toggle">
            <button className={`toggle-btn ${isLogin ? "active" : ""}`} onClick={() => setIsLogin(true)}>Login</button>
            <button className={`toggle-btn ${!isLogin ? "active" : ""}`} onClick={() => setIsLogin(false)}>Registration</button>
          </div>
          {isLogin? <Login/> : <Register/>}
        </div>
      </div>
    </>
  );
};

export default Auth;
