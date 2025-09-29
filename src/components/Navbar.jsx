import { Button, Input } from "@material-tailwind/react";
import React from "react";
import { FiGlobe, FiHeart,FiShoppingCart } from "react-icons/fi";
import { CgProfile } from "react-icons/cg";
import { HiMenu } from "react-icons/hi";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="container shadow-sm">
      <div className="flex items-center justify-between p-10 ">
        <div>
          <Link to={"/"}>
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Yandex_Market_cropp_logo.svg/2560px-Yandex_Market_cropp_logo.svg.png"
              alt=""
              className="w-56"
            />
          </Link>
        </div>
        <div>
          <Button className="bg-yellow-600 text-black flex gap-2 items-center">
            <HiMenu className="text-xl" />
            Каталог
          </Button>
        </div>
        <div className="border-yellow-600">
          <Input label="Поиск" className="w-72" />
        </div>
        <div className="flex space-x-6 text-sm text-gray-600">
          <div className="flex flex-col items-center hover:text-black ">
            <Link to="/favorites">
              <FiHeart size={24} />
            </Link>
            <span>Избранное</span>
          </div>
          <div className="flex flex-col items-center hover:text-black ">
            <Link to={"/cart"}>
              <FiShoppingCart size={24} />
            </Link>
            <span>Корзина</span>
          </div>
          <div className="flex flex-col items-center hover:text-black">
            <Link>
              <FiGlobe size={24} />
            </Link>
            <span>Русский</span>
          </div>
          <div className="flex flex-col items-center hover:text-black">
            <Link to={"/reg"}>
              <CgProfile size={24} />
            </Link>
            <span>Регистрация</span>
          </div>
        </div>

        <div>
          <Link to={"/login"}>
            <Button className="bg-gray-500 text-black">Войти</Button>
          </Link>
        </div>
      </div>
      <div className="p-4"></div>
    </div>
  );
}
