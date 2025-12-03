import { useState } from "react";
import { FaTimes } from "react-icons/fa";

export default function AuthPopup({ onClose }) {
  const [isLogin, setIsLogin] = useState(true);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [step, setStep] = useState(1);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loginInfo, setLoginInfo] = useState({
    email: "",
    password: "",
  });
  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginInfo((prev) => ({ ...prev, [name]: value }));
  };
  
  
  const [signupInfo, setSignupInfo] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleError = (msg) => {
    alert(msg);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSignupInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const { name, email, password, confirmPassword } = signupInfo;

    if (!name || !email || !password || !confirmPassword) {
      return handleError("All fields are required.");
    }
    if (password !== confirmPassword) {
      return handleError("Passwords do not match.");
    }

    try {
      const url = "http://localhost:5000/auth/signup";
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signupInfo),
      });
      const result = await response.json();
      console.log(result);
      alert(result.message || "Signup successful!");
      setIsLogin(true); // switch to login after signup
    } catch (error) {
      console.error(error);
      handleError("Signup failed. Please try again.");
    }
  };

  const handleLogin = () => {
    setIsOtpSent(true);
  };
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = loginInfo;
  
    if (!email || !password) {
      return handleError("Both email and password are required.");
    }
  
    try {
      const url = "http://localhost:5000/auth/login";
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const result = await response.json();
      console.log(result);
  
      if (response.ok) {
        alert(result.message || "Login successful!");
  
        // Send OTP after successful login
        await handleSendOtp(email);
  
        // Proceed to OTP input
        setIsOtpSent(true);
  
      } else {
        handleError(result.message || "Login failed. Please check credentials.");
      }
    } catch (error) {
      console.error(error);
      handleError("An error occurred. Please try again.");
    }
  };

  const handleSendOtp = async (targetEmail) => {
    try {
      const response = await fetch("http://localhost:5000/auth/sendOtp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: targetEmail }),
      });
  
      const result = await response.json();
      console.log("OTP Response:", result); // ✅ Log full response
  
      if (response.ok) {
        alert(result.message || "OTP sent!");
      } else {
        console.error("OTP Error:", result); // ✅ Log detailed error
        alert(result.message || "Failed to send OTP.");
      }
    } catch (error) {
      console.error("OTP Catch Error:", error); // ✅ Log catch error
      alert("OTP error. Try again.");
    }
  };
  
 
  const handleOtpSubmit = async () => {
    const otpString = otp.join("");
  
    if (otpString.length !== 6) {
      alert("Please enter a valid 6-digit OTP.");
      return;
    }
  
    try {
      const url = "http://localhost:5000/auth/verifyOtp";
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginInfo.email,  otp: otp.join("") }), // Using login email
      });
      const result = await response.json();
      console.log(result);
  
      if (response.ok) {
        alert(result.message || "OTP Verified. You are now logged in.");
        // ✅ Optionally store token if provided
        if (result.token) {
          localStorage.setItem("token", result.token);
        }
        onClose(); // ✅ Close the popup on success
      } else {
        handleError(result.message || "Invalid OTP. Please try again.");
      }
    } catch (error) {
      console.error(error);
      handleError("Failed to verify OTP. Please try again.");
    }
  };
  
  
       

  


  const handleOtpChange = (e, index) => {
    const newOtp = [...otp];
    newOtp[index] = e.target.value.slice(0, 1);
    setOtp(newOtp);

    if (e.target.value && index < 5) {
      document.getElementById(`otp-input-${index + 1}`).focus();
    }
  };
  

  const handleResendOtp = async () => {
    try {
      const response = await fetch("http://localhost:5000/auth/sendOtp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginInfo.email }),
      });
  
      const result = await response.json();
      if (response.ok) {
        alert(result.message || "OTP has been resent to your email.");
      } else {
        alert(result.message || "Failed to resend OTP. Please try again later.");
      }
    } catch (error) {
      console.error(error);
      alert("An error occurred while resending OTP.");
    }
  };
  const handleEmailSubmit = () => {
    setStep(2);
  };

  const handleCodeSubmit = () => {
    setStep(3);
  };

  const handleResendCode = () => {
    alert("Verification code resent!");
  };

  const handleCodeChange = (index, value) => {
    if (value.length > 1) return;
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
  };

  const handlePasswordSubmit = () => {
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert("Password reset successful! Redirecting...");
    setIsForgotPassword(false);
    setIsLogin(true);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-20 px-4 mt-28 ">
      <div className="bg-white shadow-lg rounded-lg flex flex-col lg:flex-row w-full max-w-4xl max-h-[90vh] overflow-y-auto relative">
        <div className={`w-full lg:w-1/2 flex justify-center items-center ${isLogin ? "order-last" : ""}`}>
          <img 
            src={isLogin ? "/login.png" : "/regis.png"} 
            alt={isLogin ? "Login Illustration" : "Register Illustration"} 
            className="h-48 md:h-64 lg:h-full w-full object-contain" 
          />
        </div>

        <div className="w-full lg:w-1/2 p-8 relative flex flex-col justify-center">
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-600 hover:text-gray-800">
            <FaTimes size={20} />
          </button>

          {isForgotPassword ? (
            <div>
              {step === 1 ? (
                <>
                  <h2 className="text-2xl font-bold mb-4 text-center text-[#6A381F]">Reset Password</h2>
                  <p className="text-gray-600 mb-4 text-center">Enter your email to receive a verification code.</p>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-2 border rounded-lg mb-4"
                  />
                  <button onClick={handleEmailSubmit} className="w-full bg-[#6A381F] text-white py-2 rounded-lg hover:bg-[#DCAB6B]">Send Code</button>
                </>
              ) : step === 2 ? (
                <>
                 <h2 className="text-2xl font-bold mb-4 text-center text-[#6A381F]">Enter OTP</h2>

<div className="flex justify-center space-x-2 mb-4">
  {otp.map((digit, index) => (
    <input
      key={index}
      id={`otp-input-${index}`}
      type="text"
      value={digit}
      onChange={(e) => handleOtpChange(e, index)}
      maxLength="1"
      className="w-12 h-12 text-center border border-gray-300 rounded-md focus:outline-none focus:border-[#6A381F] text-lg"
    />
  ))}
</div>

<button
  onClick={handleOtpSubmit}
  className="w-full bg-[#6A381F] text-white py-2 rounded-md hover:bg-[#DCAB6B] transition-all duration-200"
>
  Verify OTP
</button>

<button
  onClick={handleResendOtp}
  className="w-full mt-2 bg-gray-200 text-gray-700 py-2 rounded-md hover:bg-gray-300 transition-all duration-200"
>
  Resend OTP
</button>

                </>
              ) : (
                <>
                  <h2 className="text-2xl font-bold mb-4 text-center text-[#6A381F]">Create New Password</h2>
                  <input
                    type="password"
                    placeholder="New Password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full p-2 border rounded-lg mb-2"
                  />
                  <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full p-2 border rounded-lg mb-4"
                  />
                  <button onClick={handlePasswordSubmit} className="w-full bg-[#6A381F] text-white py-2 rounded-lg hover:bg-[#DCAB6B]">Reset Password</button>
                </>
              )}
            </div>
          ) : isLogin && !isOtpSent ? (
            <>
             <form onSubmit={handleLoginSubmit}>
  <h2 className="text-2xl font-bold mb-2 text-center text-[#6A381F]">Welcome back!</h2>
  <p className="text-gray-600 mb-6 text-center lg:text-left">Enter to get unlimited access to data & information.</p>

  <label className="text-sm font-medium">Email *</label>
  <input 
    type="email" 
    name="email"
    value={loginInfo.email}
    onChange={handleLoginChange}
    placeholder="Enter your email" 
    className="w-full border border-gray-300 rounded-md p-2 mb-4" 
  />

  <label className="text-sm font-medium">Password *</label>
  <input 
    type="password" 
    name="password"
    value={loginInfo.password}
    onChange={handleLoginChange}
    placeholder="Enter password" 
    className="w-full border border-gray-300 rounded-md p-2 mb-2" 
  />

  <div className="flex justify-between items-center mb-4">
    <label className="flex items-center"><input type="checkbox" className="mr-2" /> Remember me</label>
    <button onClick={() => setIsForgotPassword(true)} type="button" className="text-blue-500 text-sm">Forgot your password?</button>
  </div>

  <button type="submit" className="w-full bg-[#6A381F] text-white py-2 rounded-md hover:bg-[#DCAB6B]">Log In</button>

  <p className="text-center my-4 text-gray-500">Or, Login with</p>

  <button type="button" className="w-full border border-gray-300 flex items-center justify-center py-2 rounded-md hover:bg-gray-100">
    <img src="https://img.icons8.com/color/48/000000/google-logo.png" alt="Google" className="h-5 w-5 mr-2" />
    Sign in with Google
  </button>

  <p className="text-center text-sm mt-4">Don't have an account? 
    <button onClick={() => setIsLogin(false)} type="button" className="text-blue-500 ml-1">Register here</button>
  </p>
</form>


            </>
          ) : isOtpSent ? (
            <>
              <h2 className="text-2xl font-bold mb-4 text-center text-[#6A381F]">Enter OTP</h2>
              <div className="flex justify-center space-x-2 mb-4">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-input-${index}`}
                    type="text"
                    value={digit}
                    onChange={(e) => handleOtpChange(e, index)}
                    maxLength="1"
                    className="w-12 h-12 text-center border border-gray-300 rounded-md"
                  />
                ))}
              </div>
              <button onClick={handleOtpSubmit} className="w-full bg-[#6A381F] text-white py-2 rounded-md hover:bg-[#DCAB6B]">Verify OTP</button>
            </>
          ) : (
            <>
            <form onSubmit={handleSignup} className="flex flex-col">
  <h2 className="text-2xl font-bold text-[#6A381F] mb-4 text-center lg:text-left">REGISTRATION FORM</h2>

  <label className="text-sm font-medium">Name</label>
  <input 
    type="text" 
    name="name" 
    value={signupInfo.name} 
    onChange={handleChange} 
    className="w-full border border-gray-300 rounded-md p-2"
  />

  <label className="text-sm font-medium">Your Email</label>
  <input 
    type="email" 
    name="email" 
    value={signupInfo.email} 
    onChange={handleChange} 
    className="w-full border border-gray-300 rounded-md p-2"
  />

  <label className="text-sm font-medium">Password</label>
  <input 
    type="password" 
    name="password" 
    value={signupInfo.password} 
    onChange={handleChange} 
    className="w-full border border-gray-300 rounded-md p-2"
  />

  <label className="text-sm font-medium">Confirm Password</label>
  <input 
    type="password" 
    name="confirmPassword"  
    value={signupInfo. confirmPassword} 
    onChange={handleChange} 
    className="w-full border border-gray-300 rounded-md p-2"
  />

  <div className="flex items-center mt-4">
    <input type="checkbox" className="mr-2"/>
    <p className="text-sm">I agree to the <a href="#" className="text-blue-500">Terms and Conditions</a></p>
  </div>

  <button type="submit" className="w-full bg-[#6A381F] text-white py-2 rounded-md hover:bg-[#DCAB6B] transition mt-4">Register</button>

  <p className="text-center text-sm mt-4">Already have an account? 
    <button onClick={() => setIsLogin(true)} className="text-blue-500 ml-1">Login here</button>
  </p>
</form>
           </>
          )}
        </div>
      </div>
    </div>
  );
}