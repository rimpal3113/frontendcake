import React from "react";
import { motion } from "framer-motion"; // Import Framer Motion
import "animate.css"; // Import Animate.css

const AboutPage = () => {
  const cakes = [
    {
      id: 1,
      name: "Chocolate Fudge Cake",
      description: [
        "Rich and moist chocolate cake layered with decadent fudge filling.",
        "Perfect for chocolate lovers who enjoy a decadent treat.",
        "Made with premium cocoa and fresh ingredients.",
      ],
      ingredients: "Ingredients: Cocoa, Flour, Sugar, Eggs, Butter, Vanilla Extract.",
      image: require("../assets/a.jpg"),
    },
    {
      id: 2,
      name: "Strawberry Shortcake",
      description: [
        "Light sponge cake topped with fresh strawberries and whipped cream.",
        "A refreshing dessert for any occasion.",
        "Made with farm-fresh strawberries and fluffy whipped cream.",
      ],
      ingredients: "Ingredients: Strawberries, Flour, Sugar, Eggs, Whipped Cream.",
      image: require("../assets/a2.jpg"),
    },
    {
      id: 3,
      name: "Red Velvet Cake",
      description: [
        "Smooth, velvety cake with a slight cocoa flavor.",
        "Topped with rich cream cheese frosting.",
        "A classic favorite for celebrations.",
      ],
      ingredients: "Ingredients: Cocoa, Buttermilk, Flour, Sugar, Cream Cheese Frosting.",
      image: require("../assets/a3.jpg"),
    },
  ];

  return (
    <div className="max-w-screen-2xl mx-auto mt-32">
      {/* Hero Section */}
      <div
        className="relative bg-cover bg-center h-[400px] flex items-center justify-center text-center"
        style={{
          backgroundImage: `url(${require("../assets/bga.jpg")})`, // Replace with your background image
        }}
      >
        <div className="p-8 rounded-lg">
          {/* Animated Title */}
          <motion.h1
            className="text-4xl font-bold text-black mb-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            About Us
          </motion.h1>

          {/* Animated Description */}
          <motion.p
            className="text-lg text-black"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Welcome to our cake shop! We specialize in creating delicious and beautiful cakes for every occasion.
          </motion.p>

          {/* Animated List */}
          <motion.ul
            className="text-black mt-4 text-left"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <li>🎂 Freshly baked cakes every day</li>
            <li>🍓 Made with high-quality ingredients</li>
            <li>🎉 Perfect for birthdays, weddings, and celebrations</li>
          </motion.ul>
        </div>
      </div>

      {/* Celebrate with GR Cake Shop Section */}
      <div className="px-4 py-8">
        <h2 className="text-3xl font-semibold text-center text-[#6A381F] mb-6">
          Celebrate with GR Cake
        </h2>
        <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto">
          At GR Cake Shop, we believe every celebration deserves a special touch. From birthdays to weddings, 
          our cakes are crafted with love and care to make your moments unforgettable. With a wide variety of 
          flavors, designs, and customizations, we ensure that every cake is as unique as your celebration. 
          Let us be a part of your joyous occasions and make them even sweeter!
        </p>
      </div>

      {/* Cakes Section */}
      <div className="px-4 py-8 mt-8">
        <h2 className="text-3xl font-semibold text-center text-gray-800 mb-8">Our Delicious Cakes</h2>
        <div className="space-y-12">
          {cakes.map((cake, index) => (
            <div
              key={cake.id}
              className={`flex flex-col md:flex-row ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              } items-center gap-8`}
            >
              {/* Cake Image */}
              <div
                className={`w-full md:w-1/3 animate__animated ${
                  index % 2 === 0 ? "animate__fadeInLeft" : "animate__fadeInRight"
                }`}
                style={{
                  animationDelay: `${index * 0.2}s`,
                  animationDuration: "2s", // Slow down the animation
                }}
              >
                <img
                  src={cake.image}
                  alt={cake.name}
                  className="w-full h-auto rounded-lg shadow-lg object-cover"
                />
              </div>

              {/* Cake Description */}
              <div
                className={`w-full md:w-2/3 animate__animated animate__fadeInUp`}
                style={{
                  animationDelay: `${index * 0.2}s`,
                  animationDuration: "2s", // Slow down the animation
                }}
              >
                <h3 className="text-2xl font-semibold text-[#6A381F] mb-4">
                  {cake.name}
                </h3>
                <ul className="list-disc list-inside text-gray-700 text-lg mb-2">
                  {cake.description.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
                <p className="text-gray-500 text-sm">{cake.ingredients}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;