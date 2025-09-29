import { Spinner } from "@material-tailwind/react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useEffect, useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { useParams } from "react-router-dom";
import { useZustandStore } from "../hooks/zustandStore";

async function getProduct(productId) {
  const res = await axios.get(
    `http://localhost:4200/api/products/${productId}`
  );
  return res.data;
}

const ProductInfo = () => {
  const { productId } = useParams();
  const [mainImage, setMainImage] = useState("");

  const {
    data: product,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => getProduct(productId),
    enabled: !!productId,
  });

  const { favorite, addToFavorite, removeFromFavorite, addToCart, cart } =
    useZustandStore();

  const isFavorite = product ? favorite.includes(product._id) : false;
  const cartItem = product
    ? cart.find((c) => c.productId === product._id)
    : null;
  const isInCart = !!cartItem;

  useEffect(() => {
    if (product?.images?.length > 0) {
      setMainImage(product.images[0]);
    }
  }, [product]);

  if (isLoading)
    return (
      <div className="flex justify-center items-center py-[99px] text-[#0b2b5e]">
        <Spinner className="w-[50px] h-[50px]" />
      </div>
    );

  if (isError)
    return (
      <div className="font-golos flex justify-center items-center text-center text-2xl text-red-500 py-[106px]">
        Ошибка загрузки: {error?.response?.data?.message || error.message}
      </div>
    );

  if (!product)
    return (
      <div className="font-golos flex justify-center items-center text-center text-3xl text-[#d92e15] py-[106px]">
        Товар не найден
      </div>
    );

  return (
    <div className="justify-between px-14 font-golos mb-4 pt-10">
      <div className="flex justify-between items-start">
        {/* Левая часть */}
        <div className="flex gap-4 items-start">
          {/* Превью */}
          <div className="flex flex-col gap-2">
            {product.images?.map((img, i) => (
              <div
                key={i}
                className="border rounded-lg overflow-hidden cursor-pointer hover:border-red h-[54px] w-[54px]"
              >
                <img
                  src={img}
                  onClick={() => setMainImage(img)}
                  className={`w-full h-full object-contain ${
                    mainImage === img ? "ring-1 ring-[#d92e15]" : ""
                  }`}
                  alt="thumb"
                />
              </div>
            ))}
          </div>

          {/* Главная картинка */}
          <img
            src={mainImage || "/no-image.png"}
            alt={product.name}
            className="w-96 h-full object-cover rounded-3xl"
          />

          {/* Описание */}
          <div className="flex flex-col ml-4">
            <h2 className="text-2xl font-medium dark:text-white">
              {product.name}
            </h2>
            <div className="mt-6 text-gray-700 dark:text-gray-400">
              <h3 className="text-lg font-semibold mb-2">О товаре</h3>
              <p className="whitespace-pre-line text-[15px] leading-8">
                {product.description || "Этот товар не имеет описания."}
              </p>
            </div>
          </div>
        </div>

        {/* Правая часть */}
        <div className="flex flex-col gap-6 w-[328px] h-[260px] p-[24px] shadow-lg rounded-lg border">
          <div className="flex justify-between items-start">
            <div className="text-[20px] font-medium text-black flex flex-col dark:text-white">
              {product.fullPrice && (
                <div className="text-xs line-through text-[#6c7178]">
                  {product.fullPrice.toLocaleString()} сум
                </div>
              )}
              {product.sellPrice?.toLocaleString()} сум
            </div>
            <p className="text-xs font-semibold text-[#6c7178] mt-1.5">
              Код: {product.code || product._id.slice(-6)}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-[32px] h-[32px] bg-[#f5f5f7] rounded-md flex items-center justify-center">
              <IoCartOutline size={18} className="text-[#50cd47]" />
            </div>
            <div className="text-sm text-gray-600">
              Количество:{" "}
              <span className="font-medium">{product.available} шт</span>
            </div>
          </div>

          {/* Кнопки */}
          <div className="flex flex-col gap-2">
            <button
              className="w-[280px] h-[45px] rounded-xl font-semibold bg-[#f7f8f8] text-[#d92e15]"
              onClick={() => addToCart(product._id)}
            >
              {isInCart ? "В корзине" : "Добавить в корзину"}
            </button>

            <div className="flex items-center gap-2">
              <button
                className="text-red-500 text-md w-[44px] h-[44px] flex items-center justify-center rounded-xl bg-[#d92e151f]"
                onClick={() =>
                  isFavorite
                    ? removeFromFavorite(product._id)
                    : addToFavorite(product._id)
                }
              >
                {isFavorite ? <FaHeart /> : <FaRegHeart />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;
