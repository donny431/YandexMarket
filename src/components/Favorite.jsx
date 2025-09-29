import React from "react";
import { HeartIcon as HeartSolid, ShoppingCartIcon } from "@heroicons/react/24/solid";
import { useNavigate } from "react-router-dom";
import { useZustandStore } from "../hooks/zustandStore";

export default function Favorite() {
  const { favorite, products, removeFromFavorite, addToCart, cart } = useZustandStore();
  const navigate = useNavigate();

  const favoriteProducts = products.filter((p) => favorite.includes(p._id));

  if (favoriteProducts.length === 0) {
    return (
      <div className="text-center text-xl text-gray-600 min-h-[220px] flex items-center justify-center">
        Нет избранных товаров :(
      </div>
    );
  }

  return (
    <div className="px-14 py-4 bg-[#f8f8f9] dark:bg-blue duration-1000">
      <div className="flex gap-6 flex-wrap">
        {favoriteProducts.map((product) => {
          const inCart = cart.includes(product._id);

          return (
            <div
              key={product._id}
              className="relative rounded-xl shadow-md hover:shadow-lg cursor-pointer overflow-hidden flex flex-col w-64"
            >
              {product.images && product.images.length > 0 ? (
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover rounded-t-xl"
                  onClick={() => navigate(`/products/${product._id}`)}
                />
              ) : (
                <div
                  className="w-full h-48 bg-gray-200 flex items-center justify-center rounded-t-xl"
                  onClick={() => navigate(`/products/${product._id}`)}
                >
                  <span className="text-gray-500">Нет фото</span>
                </div>
              )}

              <div className="p-4 bg-white/90 backdrop-blur-sm rounded-b-xl flex flex-col gap-2">
                <h2 className="text-lg font-semibold">{product.name}</h2>
                <p className="text-sm text-gray-500">
                  Категория: {product.category?.name || "Без категории"}
                </p>

                <div className="flex items-center justify-between mt-2">
                  <p className="text-red-600 font-bold">
                    {product.sellPrice.toLocaleString()} сум
                  </p>

                  <div className="flex gap-2">
                    <button
                      className="p-2 rounded-lg hover:bg-red-100 transition"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFromFavorite(product._id);
                      }}
                    >
                      <HeartSolid className="w-6 h-6 text-red-600" />
                    </button>

                    <button
                      className={`p-2 rounded-lg transition ${
                        inCart ? "bg-green-600" : "bg-red-600"
                      } text-white hover:bg-red-700`}
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product._id);
                      }}
                    >
                      <ShoppingCartIcon className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
