import React from "react";

const CakeCard = ({ cake }) => {
  return (
    <div className="max-w-xs rounded-lg shadow-lg overflow-hidden bg-white">
      <img
        src={cake.image}
        alt={cake.name}
        className="w-full h-56 object-cover transform transition duration-300 ease-in-out hover:scale-105"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 truncate">{cake.name}</h3>
        <div className="flex justify-between items-center mt-2">
          <span className="text-xl font-bold text-gray-900">${cake.price}</span>
          <div className="flex items-center">
            <span className="text-yellow-500">{`★`.repeat(cake.rating)}</span>
            <span className="text-gray-400 ml-1">{`(${cake.rating})`}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const CakeGallery = () => {
  const cakes = [
    {
      id: 1,
      name: "Chocolate Fudge Cake",
      price: 25.99,
      rating: 4,
      image: "https://via.placeholder.com/300x200?text=Chocolate+Fudge+Cake",
    },
    {
      id: 2,
      name: "Vanilla Cream Cake",
      price: 20.50,
      rating: 5,
      image: "https://via.placeholder.com/300x200?text=Vanilla+Cream+Cake",
    },
    {
      id: 3,
      name: "Strawberry Shortcake",
      price: 22.30,
      rating: 4,
      image: "https://via.placeholder.com/300x200?text=Strawberry+Shortcake",
    },
    {
      id: 4,
      name: "Red Velvet Cake",
      price: 28.99,
      rating: 5,
      image: "https://via.placeholder.com/300x200?text=Red+Velvet+Cake",
    },
    {
      id: 5,
      name: "Lemon Meringue Cake",
      price: 18.99,
      rating: 4,
      image: "https://via.placeholder.com/300x200?text=Lemon+Meringue+Cake",
    },
    {
      id: 6,
      name: "Carrot Cake",
      price: 24.99,
      rating: 3,
      image: "https://via.placeholder.com/300x200?text=Carrot+Cake",
    },
    {
      id: 7,
      name: "Coconut Cream Cake",
      price: 26.50,
      rating: 4,
      image: "https://via.placeholder.com/300x200?text=Coconut+Cream+Cake",
    },
    {
      id: 8,
      name: "Tiramisu Cake",
      price: 29.90,
      rating: 5,
      image: "https://via.placeholder.com/300x200?text=Tiramisu+Cake",
    },
    {
      id: 9,
      name: "Pineapple Upside Down Cake",
      price: 21.75,
      rating: 4,
      image: "https://via.placeholder.com/300x200?text=Pineapple+Upside+Down+Cake",
    },
    {
      id: 10,
      name: "Coffee Cake",
      price: 19.80,
      rating: 3,
      image: "https://via.placeholder.com/300x200?text=Coffee+Cake",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 p-6">
      {cakes.map((cake) => (
        <CakeCard key={cake.id} cake={cake} />
      ))}
    </div>
  );
};

export default CakeGallery;
