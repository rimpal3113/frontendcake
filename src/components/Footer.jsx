import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa"; 

const Footer = () => {
  return (
    <footer className="bg-[#DCAB6B] text-black py-10 border border-gray-300 rounded-2xl shadow-md mx-4 my-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between">
          
          <div className="w-full md:w-1/4 mb-6 md:mb-0 flex flex-col items-start">
            <img
              src="g.png"  
              alt="Logo"
              className="h-12 mb-4"  
            />
          </div>

          
          <div className="w-full md:w-1/4 mb-6 md:mb-0 flex flex-col items-start">
            <h3 className="font-semibold text-2xl mb-4 text-[#6A381F]">Contact Us</h3>
            <p>Email: <a href="mailto:contact@domain.com" className="text-black hover:text-blue-500 no-underline">thakorrimpal30@gmail.com</a></p>
            <p>Phone: <a href="tel:+1234567890" className="text-black hover:text-blue-500 no-underline">+91 8488904795</a></p>
            <p>Address: anand</p>
          </div>

          
          <div className="w-full md:w-1/4 mb-6 md:mb-0 flex flex-col items-start">
            <h3 className="font-semibold text-2xl mb-4  text-[#6A381F]">Follow Us</h3>
            <div className="flex space-x-4 mb-6">
              <a href="#" className=" hover:text-blue-500  text-[#6A381F]">
                <FaFacebook size={20} />
              </a>
              <a href="#" className=" text-[#6A381F] hover:text-blue-400">
                <FaTwitter size={20} />
              </a>
              <a href="#" className=" text-[#6A381F] hover:text-pink-500">
                <FaInstagram size={20} />
              </a>
              <a href="#" className=" text-[#6A381F] hover:text-blue-700">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          
          <div className="w-full md:w-1/4 mb-6 md:mb-0 flex flex-col items-start">
            <h3 className="font-semibold text-2xl mb-4  text-[#6A381F]">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-black hover:text-blue-500 no-underline">Home</a>
              </li>
              <li>
                <a href="/about" className="text-black hover:text-blue-500 no-underline">About Us</a>
              </li>
              <li>
                <a href="/helppage" className="text-black hover:text-blue-500 no-underline">Help</a>
              </li>
              <li>
                <a href="/allcakes" className="text-black hover:text-blue-500 no-underline">All Cakes</a>
              </li>
              <li>
                <a href="/contactuspage" className="text-black hover:text-blue-500 no-underline">Contact</a>
              </li>
              <li>
                <a href="/gallary" className="text-black hover:text-blue-500 no-underline">Gallery</a>
              </li>
            </ul>
          </div>
        </div>

       
        <div className="text-center mt-10 border-t pt-4   text-[#6A381F]">
          <p>&copy; 2025 Celebrate with GR cake. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;