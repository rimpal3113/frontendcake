import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { Routes, Route, BrowserRouter } from "react-router-dom"; 
import Home from './screens/Home'; 
import About from './screens/About.jsx';
import Allcakes from './screens/Allcakes.jsx';

import Weddingcake from './pages/Weddingcake.jsx';
import Seasonalcake from './pages/Seasonalcake.jsx';
import Themecake from './pages/Themecake.jsx';
import Sweetcup from './pages/Sweetcup.jsx';
import Pastry from './pages/Pastry.jsx';
import Special from './pages/Special.jsx';
import Customized from './pages/Customized.jsx';
import HelpPage from './screens/HelpPage.jsx'; 
import ContactUsPage from './screens/ContactUsPage.jsx';
import Gallary from './screens/Gallary.jsx';
import Cake from './screens/Cake.jsx';
import FavoritesPage from './screens/FavoritesPage.jsx';
import LoginPopup from './components/LoginPopup.jsx';
import Cart from './screens/Cart.jsx';
import PlaceOrder from './screens/PlaceOrder.jsx';
import OrderSummary from './components/OrderSummary.jsx';
import  { useEffect,useContext } from 'react';
import AOS from 'aos';
import Auth from './pages/Auth.jsx';
import OtpVerification from './pages/OtpVerification.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import ResetPassword from './pages/ResetPassword.jsx';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Login from './components/Login.jsx';
import Register from './components/Register.jsx';
import axios from 'axios';
import { Contex } from './index.js';


import Profile from './screens/Profile.jsx';
import Birthdaycake from './pages/Birthdaycake.jsx';
import SearchResults from './pages/SearchResults.jsx';
import Wishlist from './screens/Wishlist.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import CustomizedCakePage from './screens/CustomizedCakePage.jsx';




function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Duration of animation
    });
  }, []);

  const { setIsAuthenticated, setUser } = useContext(Contex);

  useEffect(() => {
    const getUser = async () => {
      await axios
        .get("http://localhost:4000/api/v1/user/me", { withCredentials: true })
        .then((res) => {
          setUser(res.data.user);
          setIsAuthenticated(true);
        })
        .catch((err) => {
          setUser(null);
          setIsAuthenticated(false);
        });
    };
    getUser();
  }, []);


  return (
   
    <div>
      <CustomCursor/>
      <BrowserRouter>
      <Navbar />
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/About" element={<About />} />
      <Route path="/Allcakes" element={<Allcakes />} />
      <Route path="/Birthdaycake" element={<Birthdaycake />} />
      <Route path="/Weddingcake" element={<Weddingcake/>} />
      <Route path="/Seasonalcake" element={<Seasonalcake />} />
      <Route path="/Themecake" element={<Themecake />} />
      <Route path="/Sweetcup" element={<Sweetcup />} />
      <Route path="/Pastry" element={<Pastry/>} />
      <Route path="/Special" element={<Special />} />
      <Route path="/Customized" element={<Customized />} />
      <Route path="/HelpPage" element={<HelpPage />} />
      <Route path="/ContactUsPage" element={<ContactUsPage />} />
      <Route path="/Gallary" element={<Gallary />} />
      <Route path="/Cake/:id" element={<Cake />} /> {/* ✅ Corrected route */}
      <Route path="/FavoritesPage" element={<FavoritesPage/>} />
      <Route path="/LoginPopup" element={<LoginPopup/>} />
      <Route path="/Cart" element={<Cart/>} />
      <Route path="/PlaceOrder" element={<PlaceOrder/>} />
      <Route path="/PlaceOrder" element={<PlaceOrder/>} />
      <Route path="/OrderSummary" element={<OrderSummary/>} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/otp-verification/:email/:phone" element={<OtpVerification/>} />
      <Route path="/forgot" element={<ForgotPassword />} />
      <Route path="/password/reset/:token" element={<ResetPassword />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/Wishlist" element={<Wishlist/>} />
      <Route path="/Profile" element={<Profile />} />
      <Route path="/SearchResults" element={<SearchResults />} />
      <Route path="/customized-cake/:id" element={<CustomizedCakePage />} />
     </Routes>
     <ToastContainer theme="colored"/>
     </BrowserRouter>
      <Footer />

    </div>
  )
}

export default App
