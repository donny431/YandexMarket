import React, { useState } from "react";
import { useAuthStore } from "../hooks/useAuthStore";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuthStore();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userData = await login(username, password);
    if (userData) {
      navigate("/"); // редирект на главную
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://abrakadabra.fun/uploads/posts/2021-12/1640884050_5-abrakadabra-fun-p-fon-dlya-zuma-komnata-5.jpg')",
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg w-80 h-[300px] flex flex-col gap-5 rounded-xl mt-10  p-10 mx-auto"
      >
        <div className="text-xl text-center ">
          <h1>Войти</h1>
        </div>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Логин"
          className="border p-2 rounded"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Пароль"
          className="border p-2 rounded"
        />
        <button type="submit" className="bg-yellow-600 text-black p-2 rounded-xl">
          Login
        </button>
      </form>
    </div>
  );
}
