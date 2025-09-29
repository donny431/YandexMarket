import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const response = await axios.get(`http://localhost:4200/api/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.error("Ошибка при загрузке продукта:", error);
      }
    }
    fetchProduct();
  }, [id]);

  if (!product) {
    return (
      <div className="w-screen h-screen flex items-center justify-center text-red-500 font-bold text-xl">
        Mahsulot topilmadi 😢
      </div>
    );
  }

  return (
    <div className="w-screen h-screen relative">
      <img
        src={product.images[0]}
        alt={product.name}
        className="w-full h-full object-cover"
      />

      {/* Информация о продукте поверх картинки */}
      <div className="absolute bottom-4 left-4 bg-black/50 text-white p-4 rounded-lg">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="mt-2 text-xl">
          Цена: <span className="font-bold text-red-400">{product.sellPrice.toLocaleString()} сум</span>
        </p>
        <p>Рейтинг: ⭐ {product.rating}</p>
        <p>Отзывы: {product.review || 0}</p>
        <p>Заказы: {product.orders}</p>
      </div>
    </div>
  );
}
