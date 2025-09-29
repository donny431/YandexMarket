import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HeartIcon as HeartOutline } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid, ShoppingCartIcon } from "@heroicons/react/24/solid";
import { useAuthStore } from "../hooks/useAuthStore";
import Footer from "../components/Footer";

export default function AllProducts() {
  const navigate = useNavigate();
  const {
    user,
    products = [],   // ✅ дефолт — массив
    favorite = [],   // ✅ дефолт — массив
    cart = [],       // ✅ дефолт — массив
    fetchProducts,
    addToFavorite,
    removeFromFavorite,
    addToCart,
  } = useAuthStore();

  const [selectedCategory, setSelectedCategory] = useState("Все");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (!products || products.length === 0) return; // ✅ защита
    const uniqueCategories = [
      "Все",
      ...new Set(
        products.map((p) => (p.category ? p.category.name : "Без категории"))
      ),
    ];
    setCategories(uniqueCategories);
  }, [products]);

  const filteredProducts =
    selectedCategory === "Все"
      ? products || [] // ✅ защита
      : (products || []).filter(
          (p) => (p.category ? p.category.name : "Без категории") === selectedCategory
        );

  const handleLike = (e, productId) => {
    e.stopPropagation();
    if (!user) return alert("Сначала войдите!");
    favorite.includes(productId)
      ? removeFromFavorite(productId)
      : addToFavorite(productId);
  };

  const handleAddToCart = (e, productId) => {
    e.stopPropagation();
    if (!user) return alert("Сначала войдите!");
    addToCart(productId);
  };

  return (
    <div className="p-6 shadow-sm">
      {/* Категории */}
      <div className="flex gap-4 mb-6 flex-wrap">
        {(categories || []).map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl transition ${
              selectedCategory === cat
                ? "bg-red-600 text-white shadow-md"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Сетка продуктов */}
      <div className="grid grid-cols-4 gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => {
            const isLiked = favorite.includes(product._id);
            const inCart = cart.includes(product._id);

            return (
              <div
                key={product._id}
                onClick={() => navigate(`/products/${product._id}`)}
                className="relative rounded-xl shadow-md hover:shadow-lg cursor-pointer overflow-hidden flex flex-col"
              >
                {/* Фото */}
                {product.images && product.images.length > 0 ? (
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover rounded-t-xl"
                  />
                ) : (
                  <div className="w-full h-64 bg-gray-200 flex items-center justify-center rounded-t-xl">
                    <span className="text-gray-500">Нет фото</span>
                  </div>
                )}

                {/* Информация и кнопки */}
                <div className="p-4 bg-white/90 backdrop-blur-sm rounded-b-xl flex flex-col gap-2">
                  <h2 className="text-lg font-semibold">{product.name}</h2>
                  <p className="text-sm text-gray-500">
                    Категория: {product.category?.name || "Без категории"}
                  </p>

                  <div className="flex items-center justify-between mt-2">
                    <p className="text-red-600 font-bold">
                      {product.sellPrice?.toLocaleString() || 0} сум
                    </p>

                    <div className="flex gap-2">
                      {/* Лайк */}
                      <button
                        className="p-2 rounded-lg hover:bg-red-100 transition"
                        onClick={(e) => handleLike(e, product._id)}
                      >
                        {isLiked ? (
                          <HeartSolid className="w-6 h-6 text-red-600" />
                        ) : (
                          <HeartOutline className="w-6 h-6 text-gray-600" />
                        )}
                      </button>

                      {/* В корзину */}
                      <button
                        className={`p-2 rounded-lg transition ${
                          inCart
                            ? "bg-gray-400 text-white cursor-not-allowed"
                            : "bg-red-600 text-white hover:bg-red-700"
                        }`}
                        onClick={(e) => handleAddToCart(e, product._id)}
                        disabled={inCart}
                      >
                        <ShoppingCartIcon className="w-6 h-6" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="col-span-4 text-center text-gray-500">
            Товары не найдены
          </p>
        )}
      </div>
      <Footer/>
    </div>
  );
}
