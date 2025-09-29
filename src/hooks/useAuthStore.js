import { create } from "zustand";
import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:4200/api";

const safeParse = (key) => {
  try {
    const value = localStorage.getItem(key);
    if (!value || value === "undefined") return null;
    return JSON.parse(value);
  } catch {
    return null;
  }
};

export const useAuthStore = create((set, get) => ({
  user: safeParse("user"),
  token: localStorage.getItem("token") || null,
  favorite: [],
  cart: [],
  products: [],

  // 📌 Логин
  login: async (username, password) => {
    try {
      const res = await axios.post(`${API}/auth/login`, { username, password });
      console.log("📌 Ответ от сервера:", res.data);

      const token = res.data.token;
      if (!token) {
        alert("❌ Ошибка авторизации: токен не получен");
        return null;
      }

      const user = { username };
      set({ user, token });

      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);

      await get().fetchFavorites();
      await get().fetchCart();
      await get().fetchProducts();

      return user;
    } catch (err) {
      console.error("Ошибка логина:", err);
      alert(err.response?.data?.message || "Ошибка логина");
      return null;
    }
  },

  logout: () => {
    set({ user: null, token: null, favorite: [], cart: [], products: [] });
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  },

  // 📌 Получение избранного
  fetchFavorites: async () => {
    try {
      const { token } = get();
      if (!token) return;

      const res = await axios.get(`${API}/favorites`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ favorite: res.data.map((item) => item._id) }); // сохраняем id
    } catch (err) {
      console.error("Ошибка при получении избранного:", err);
    }
  },

  // 📌 Добавить в избранное
  addToFavorite: async (productId) => {
    try {
      const { token } = get();
      if (!token) return;

      await axios.post(
        `${API}/favorites`,
        { productId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      set((state) => ({ favorite: [...state.favorite, productId] }));
    } catch (err) {
      console.error("Ошибка при добавлении в избранное:", err);
    }
  },

  // 📌 Удалить из избранного
  removeFromFavorite: async (productId) => {
    try {
      const { token } = get();
      if (!token) return;

      await axios.delete(`${API}/favorites/${productId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      set((state) => ({
        favorite: state.favorite.filter((id) => id !== productId),
      }));
    } catch (err) {
      console.error("Ошибка при удалении из избранного:", err);
    }
  },

  // 📌 Получение корзины
  fetchCart: async () => {
    try {
      const { token } = get();
      if (!token) return;

      const res = await axios.get(`${API}/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ cart: res.data.map((item) => item._id) });
    } catch (err) {
      console.error("Ошибка при получении корзины:", err);
    }
  },

  // 📌 Добавить в корзину
  addToCart: async (productId) => {
    try {
      const { token } = get();
      if (!token) return;

      await axios.post(
        `${API}/cart`,
        { productId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      set((state) => ({ cart: [...state.cart, productId] }));
    } catch (err) {
      console.error("Ошибка при добавлении в корзину:", err);
    }
  },

  // 📌 Продукты
  fetchProducts: async () => {
    try {
      const res = await axios.get(`${API}/products`);
      set({ products: res.data });
    } catch (err) {
      console.error("Ошибка при получении продуктов:", err);
    }
  },
}));
