import React from "react";
import { TrashIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import { useZustandStore } from "../hooks/zustandStore";

export default function Cart() {
  const { cart, products, removeFromCart, increaseQuantity, decreaseQuantity } =
    useZustandStore();
  const navigate = useNavigate();

  const cartProducts = cart
    .map((c) => {
      const product = products.find((p) => p._id === c.productId);
      return product ? { ...product, quantity: c.quantity } : null;
    })
    .filter(Boolean);

  const totalPrice = cartProducts.reduce(
    (acc, product) => acc + (product.sellPrice || 0) * product.quantity,
    0
  );

  if (cartProducts.length === 0) {
    return (
      <div className="text-center text-xl text-gray-600 min-h-[220px] flex items-center justify-center">
        В корзине пока пусто :(
      </div>
    );
  }

  return (
    <div className="px-10 py-6 grid gap-6">
      {cartProducts.map((product) => (
        <div
          key={product._id}
          className="flex items-center justify-between bg-white rounded-xl shadow-md p-4"
        >
          <img
            src={product.images?.[0] || ""}
            alt={product.name}
            className="w-20 h-20 object-cover rounded-lg cursor-pointer"
            onClick={() => navigate(`/products/${product._id}`)}
          />

          <div className="flex-1 mx-4">
            <h2 className="text-lg font-semibold">{product.name}</h2>
            <p className="text-gray-500 text-sm">
              {product.category?.name || "Без категории"}
            </p>
            <p className="text-red-600 font-bold">
              {(product.sellPrice * product.quantity).toLocaleString()} сум
            </p>

            <div className="flex items-center gap-3 mt-2">
              <button
                className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
                onClick={() =>
                  decreaseQuantity(product.productId || product._id)
                }
              >
                ➖
              </button>
              <span className="text-lg font-semibold">{product.quantity}</span>
              <button
                className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
                onClick={() =>
                  increaseQuantity(product.productId || product._id)
                }
              >
                ➕
              </button>
            </div>
          </div>

          <button
            className="p-2 rounded-lg hover:bg-gray-100 transition"
            onClick={() => removeFromCart(product._id)}
          >
            <TrashIcon className="w-6 h-6 text-red-600" />
          </button>
        </div>
      ))}

      
      <div className="flex justify-end items-center border-t pt-4 mt-4">
        <h2 className="text-xl font-bold">
          Итого:{" "}
          <span className="text-red-600">
            {totalPrice.toLocaleString()} сум
          </span>
        </h2>
      </div>
    </div>
  );
}
