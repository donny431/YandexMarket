import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:4200/api/auth/register", form);
      alert("✅ Регистрация успешна!");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "❌ Ошибка регистрации");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen h-screen bg-cover bg-center   " style={{ backgroundImage: "url('https://abrakadabra.fun/uploads/posts/2021-12/1640884050_5-abrakadabra-fun-p-fon-dlya-zuma-komnata-5.jpg'"}}>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-80 h-[300px] space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-red-600">Регистрация</h2>
        <input
          type="text"
          name="username"
          placeholder="Имя"
          value={form.username}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Пароль"
          value={form.password}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <button
          type="submit"
          className="w-full bg-yellow-600 py-2 rounded-xl"
        >
          Создать
        </button>
      </form>
    </div>
  );
}
