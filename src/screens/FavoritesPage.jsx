import React from 'react';

const FavoritesPage = () => {
  return (
    <div className="max-w-7xl mx-auto p-8">
      <h1 className="text-4xl font-bold text-fuchsia-800 mb-4">Your Favorite Items</h1>
      <p className="text-lg text-gray-600">Here are all your favorite items!</p>

      {/* Display favorite items here */}
      {/* You can map over a list of favorites, for example: */}
      <div className="mt-6">
        <div className="border p-4 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold">Chocolate Cake</h2>
          <p className="text-gray-600">A delicious chocolate cake with rich frosting.</p>
        </div>
        {/* Add more favorite items here */}
      </div>
    </div>
  );
};

export default FavoritesPage;
