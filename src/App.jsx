import React, { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import LayOut from "./page/LayOut";
import { useZustandStore } from "./hooks/zustandStore";
import ProductInfo from "./page/ProductInfo";
import ProductDetails from "./page/ProductDetails";
import Register from "./page/Register";
import AllProducts from "./page/Home";
import Favorite from "./components/Favorite";
import Cart from "./components/Cart";
import Login from "./page/Login";

export default function App() {
  const { fetchProducts } = useZustandStore();

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <Routes>
        <Route path="/" element={<LayOut />}>
          <Route path="/" element={<AllProducts />} />
          <Route path='/favorites' element={<Favorite/>}/>
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/reg" element={<Register />} />
          <Route path="/login" element={<Login/>}/>
          <Route path="/products/:productId" element={<ProductInfo />} />
          <Route path="/product/:id" element={<ProductDetails />} />
        </Route>
      </Routes>
    </div>
  );
}
