import React from "react";
import { Link } from "react-router-dom";

function ProductCard({ id, name, price, image }) {
  return (
    <Link to={`/product/${id}`}>
      <div class="w-64 h-80 bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
        <div class="flex justify-center items-center bg-gray-50 h-40">
          <img
            src={image}
            alt={name}
            class="w-24 h-24 object-cover rounded-lg"
          />
        </div>

        <div class="flex-1 flex flex-col justify-between p-4 text-center">
          <div>
            <h2 class="text-lg font-semibold text-gray-800 truncate">{name}</h2>
            <p class="text-gray-500 text-sm mt-1 line-clamp-2">
              High quality product
            </p>
          </div>

          <div class="mt-3">
            <span class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-sm font-medium px-4 py-1.5 rounded-full inline-block">
              {price}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
