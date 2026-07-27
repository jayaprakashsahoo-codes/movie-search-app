import React, { useState } from "react";

const Favorites = () => {
  let [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || [],
  );
  const remove = (movie) => {
    const updatedfavorites = favorites.filter((favorites) => {
      return favorites.imdbID !== movie.imdbID;
    });
    setFavorites(updatedfavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedfavorites));
  };
  return (
    <div className="flex flex-wrap justify-center gap-6 p-6">
      {favorites.map((movie) => (
        <div
          key={movie.imdbID}
          className="w-56 bg-white rounded-lg shadow-md overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-200"
        >
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="w-full h-72 object-cover"
            onError={(e) => {
              e.target.src =
                "//plus.unsplash.com/premium_photo-1710409625244-e9ed7e98f67b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bW92aWUlMjBwb3N0ZXJ8ZW58MHx8MHx8fDA%3D";
            }}
          />
          <div className="p-3 flex flex-col grow">
            <h2 className="font-semibold text-gray-800 text-sm line-clamp-2">
              {movie.Title}
            </h2>
            <p className="text-gray-500 text-xs mt-1">{movie.Year}</p>

            <button
              className="mt-auto pt-3 bg-red-600 text-white text-sm rounded-md py-1.5 hover:bg-red-700 active:bg-red-900 transition-colors"
              onClick={() => remove(movie)}
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Favorites;
