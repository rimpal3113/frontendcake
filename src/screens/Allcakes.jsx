import React from "react";
import { Link } from "react-router-dom";
import { FaBirthdayCake } from "react-icons/fa";
import { motion } from "framer-motion";

// Import images for the cards
import cardImage1 from "../assets/categoryimg/birthday.jpg";
import cardImage2 from "../assets/categoryimg/wedding.jpg";
import cardImage3 from "../assets/categoryimg/seasonal.jpg";
import cardImage4 from "../assets/categoryimg/theme.jpg";
import cardImage5 from "../assets/categoryimg/cupp.png";
import cardImage6 from "../assets/categoryimg/parties.png";
import cardImage7 from "../assets/categoryimg/special.png";
import cardImage8 from "../assets/categoryimg/customized.png";

// Import the video
import cupcakeVideo from "../assets/video/myv.mp4";

const Allcakes = () => {
  const cardData = [
    { image: cardImage1, name: "Birthday Cake", navigateTo: "/Birthdaycake" },
    { image: cardImage2, name: "Wedding Cake", navigateTo: "/Weddingcake" },
    { image: cardImage3, name: "Seasonal Cake", navigateTo: "/Seasonalcake" },
    { image: cardImage4, name: "Theme Cake", navigateTo: "/Themecake" },
    { image: cardImage5, name: "Sweet Cupcakes", navigateTo: "/Sweetcup" },
    { image: cardImage6, name: "Pastry Cake", navigateTo: "/Pastry" },
    { image: cardImage7, name: "Special Occasion Cakes", navigateTo: "/Special" },
    { image: cardImage8, name: "Customized Cakes", navigateTo: "/Customized" },
  ];

  return (
    <div className="max-w-screen-2xl mx-auto px-4 py-12 bg-gradient-to-b to-[#B4846C] min-h-screen mt-28">
      {/* Cards Section with Framer Motion */}
      <motion.div
        className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-12 mt-8 place-items-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {cardData.map((card, index) => (
          <Link to={card.navigateTo} key={index} className="no-underline text-fuchsia-900">
            <motion.div
              className="relative flex flex-col items-center p-6 rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:scale-105 bg-[#5C4033] w-72 h-80"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {/* Image Container */}
              <div className="w-56 h-56 rounded-full overflow-hidden border-4 border-yellow-500 shadow-lg transition duration-300 transform hover:rotate-3">
                <img src={card.image} alt={card.name} className="w-full h-full object-cover" />
              </div>

              {/* Card Title */}
              <h3 className="text-2xl font-bold mt-5 text-center text-yellow-300 drop-shadow-md">
                {card.name}
              </h3>
            </motion.div>
          </Link>
        ))}
      </motion.div>

      {/* Video Section with Description and Framer Motion */}
      <motion.div
        className="mt-16 flex flex-col lg:flex-row items-center lg:items-start gap-12"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {/* Video (Left Side) */}
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <video className="w-full max-w-[800px] rounded-lg shadow-xl" autoPlay muted loop>
            <source src={cupcakeVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </motion.div>

        {/* Description (Right Side) */}
        <motion.div
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <h2 className="text-4xl font-bold text-yellow-300 flex items-center justify-center lg:justify-start gap-3">
            <FaBirthdayCake className="text-5xl text-yellow-500" />
            <span className="drop-shadow-md">Delicious Cakes for Every Occasion</span>
          </h2>
          <p className="text-lg text-black mt-4 leading-relaxed">
            Indulge in our delightful selection of cakes, crafted with love and the finest ingredients.
            Whether it's a birthday, wedding, or a special celebration, we have the perfect cake for you.
            From rich chocolate to fruity delights, every bite is a moment to cherish.
          </p>
          <p className="text-lg text-white mt-4 leading-relaxed">
            Order your favorite cake today and make your celebrations even sweeter!
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Allcakes;
