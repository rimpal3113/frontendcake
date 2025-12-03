import React, { useState, useEffect,useContext} from 'react';
import { motion } from 'framer-motion';
import { Contex } from "../index";
// Import images for the slider and cards
import slide1 from '../assets/s1.jpg'; // Adjust to your actual image path
import slide2 from '../assets/s2.jpg'; // Adjust to your actual image path
import slide3 from '../assets/s3.jpg'; // Adjust to your actual image path


const Home = () => {
  const { user } = useContext(Contex);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Array of images for the slider
  const sliderImages = [slide1, slide2, slide3];

  // Function to change the slide automatically every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % sliderImages.length);
    }, 3000); // 3 seconds for auto-rotation
    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, []);

  
  // Card data (image + name)
  
  const productList = [
    {
      name: "Pastry",
      desc: "Aliquam eget augue ac urna venenatis bibendum. Cras hendrerit, sem a tincidunt accumsan, eros risus iaculis est dolor.",
      image: "/pastry.jpg", // Replace with actual cupcake image path
    },
    {
      name: "Cake",
      desc: "Aliquam eget augue ac urna venenatis bibendum. Cras hendrerit, sem a tincidunt accumsan, eros risus iaculis est dolor.",
      image: "/bcake.jpg", // Replace with actual donut image path
    },
    {
      name: "Cup cake",
      desc: "Aliquam eget augue ac urna venenatis bibendum. Cras hendrerit, sem a tincidunt accumsan, eros risus iaculis est dolor.",
      image: "/cupcake.jpg", // Replace with actual cake image path
    },
  ];
  
  

  return (
    <div className="max-w-screen-2xl mx-auto px-4 py-8 mt-28 ">
      {/* Medium Slider */}
      <div className="relative w-full h-90 bg-gray-200 rounded-md overflow-hidden">
        <img
          src={sliderImages[currentSlide]}
          alt={`Slide ${currentSlide + 1}`}
          className="w-full h-full object-cover transition-all duration-1000 ease-in-out"
        />
      </div>
      

      {/* Cards Section */}
      <motion.div
      className=" py-12 px-6 md:px-16"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      {/* Header and Stack Image */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Left Side Text */}
        <motion.div
          className="text-center lg:text-left max-w-lg"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5 }}
        >
          <h1 className="text-5xl font-cursive text-brown-800 mb-4">Welcome! {user ? user.name : ""}</h1>
          <h1 className="text-5xl font-cursive text-brown-800 mb-4">In celebrate with GR cake</h1>
          <p className="text-gray-700 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. In aliquam
            mattis vehicula. Proin tristique enim ut mauris hendrerit et iaculis
            massa auctor. Maecenas laoreet ultrices purus, et dapibus dui
            bibendum eget. Aliquam semper metus eu metus vehicula varius auctor.
          </p>
        </motion.div>

        {/* Right Side Image */}
        <motion.img
          src="/b1.jpg" // Replace with your biscuit stack image
          alt="Biscuit Stack"
          className="rounded-lg shadow-lg max-w-xs"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5 }}
        />
      </div>
     
      <motion.h2
  className="text-4xl font-extrabold text-center text-brown-700 mb-12"
  initial={{ opacity: 0, y: 40 }} // slightly more distance for a smoother slide
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 2, ease: "easeOut" }} // slowed down transition
  viewport={{ once: true }}
>
  Our Special Items
</motion.h2>
      {/* Product Items */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
  {productList.map((product, index) => (
    <motion.div
      key={index}
      className="bg-white rounded-xl shadow-lg overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 2, delay: index * 0.5, ease: "easeInOut" }}
      whileHover={{ scale: 1.05 }} // Zoom-in card on hover
    >
      {/* Image with zoom on hover */}
      <div className="overflow-hidden">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-60 object-cover" // Full cover without padding
          whileHover={{ scale: 1.1 }} // Zoom-in image on hover
          transition={{ duration: 0.7 }}
        />
      </div>
      
      {/* Content */}
      <div className="p-4 text-center">
        <h3 className="text-2xl font-bold text-brown-700 mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm">{product.desc}</p>
      </div>
    </motion.div>
        ))}
      </div>
    </motion.div>
    <div className="relative w-full">
      
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/cakevideo.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Optional Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-white/5 backdrop-blur-sm z-10"></div>

      {/* Content Section */}
      <div className="relative z-20 flex flex-col lg:flex-row items-center justify-center gap-8 p-8 rounded-lg shadow-xl mt-10">
        
        {/* Left Image Section */}
        <motion.div
          className="w-full lg:w-1/2"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 2, ease: "easeInOut" }} 
          viewport={{ once: true }}
        >
          <img
            src="/hcake.jpg"
            alt="Cupcakes"
            className="rounded-lg object-cover w-full h-96 shadow-md"
          />
        </motion.div>

        {/* Text Section */}
        <motion.div
          className="bg-white/80 p-6 rounded-lg shadow-lg max-w-md text-center relative"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold font-cursive text-gray-800 mb-4">
            Specialty Cupcakes
          </h2>
          <p className="text-gray-600 mb-4 text-sm">
            Don't forget about your SWEETheart on Valentine's Day, Sunday, February 14! Order
            your sweet cupcakes for pick up or delivery. <br />
            Please note we have a $48 minimum order for delivery 2/13-14.
          </p>
          
          <div className="mt-4">
            <span className="text-pink-500 text-3xl">♡</span>
          </div>
        </motion.div>

        {/* Right Image Section */}
        <motion.div
          className="w-full lg:w-1/2"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <img
            src="/hcup.jpg"
            alt="Cookies"
            className="rounded-lg object-cover w-full h-96 shadow-md"
          />
        </motion.div>
      </div>

      </div>
      </div>
  );
};

export default Home;
