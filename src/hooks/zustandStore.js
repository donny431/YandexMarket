import { create } from "zustand";
import axios from "axios";

const API = "http://localhost:4200/api";

export const useZustandStore = create((set, get) => ({
  products: [],
  favorite: [],
  cart: [], // [{ productId, quantity }]

  // 📌 Продукты
  fetchProducts: async () => {
    try {
      const res = await axios.get(`${API}/products`);
      set({ products: res.data });
    } catch (err) {
      console.error("Ошибка загрузки продуктов:", err);
      set({ products: [] });
    }
  },

  // 📌 Избранное
  fetchFavorites: async () => {
    try {
      const res = await axios.get(`${API}/favorites`);
      set({ favorite: res.data.map((p) => p._id) });
    } catch (err) {
      console.error("Ошибка загрузки избранного:", err);
    }
  },

  addToFavorite: async (productId) => {
    try {
      if (get().favorite.includes(productId)) return;
      await axios.post(`${API}/favorites`, { productId });
      set({ favorite: [...get().favorite, productId] });
    } catch (err) {
      console.error("Ошибка добавления в избранное:", err);
    }
  },

  removeFromFavorite: async (productId) => {
    try {
      await axios.delete(`${API}/favorites/${productId}`);
      set({ favorite: get().favorite.filter((id) => id !== productId) });
    } catch (err) {
      console.error("Ошибка удаления из избранного:", err);
    }
  },

  // 📌 Корзина
  fetchCart: async () => {
    try {
      const res = await axios.get(`${API}/cart`);
      set({ cart: res.data }); // [{ productId, quantity }]
    } catch (err) {
      console.error("Ошибка загрузки корзины:", err);
    }
  },

  addToCart: async (productId) => {
    try {
      const cart = get().cart;
      const item = cart.find((p) => p.productId === productId);

      if (item) {
        const updatedCart = cart.map((p) =>
          p.productId === productId
            ? { ...p, quantity: p.quantity + 1 }
            : p
        );
        set({ cart: updatedCart });
        await axios.put(`${API}/cart/${productId}`, { quantity: item.quantity + 1 });
      } else {
        const newItem = { productId, quantity: 1 };
        set({ cart: [...cart, newItem] });
        await axios.post(`${API}/cart`, newItem);
      }
    } catch (err) {
      console.error("Ошибка добавления в корзину:", err);
    }
  },

  increaseQuantity: async (productId) => {
    try {
      const cart = get().cart;
      const item = cart.find((p) => p.productId === productId);
      if (!item) return;

      const updatedCart = cart.map((p) =>
        p.productId === productId
          ? { ...p, quantity: p.quantity + 1 }
          : p
      );
      set({ cart: updatedCart });
      await axios.put(`${API}/cart/${productId}`, { quantity: item.quantity + 1 });
    } catch (err) {
      console.error("Ошибка увеличения количества:", err);
    }
  },

  decreaseQuantity: async (productId) => {
    try {
      const cart = get().cart;
      const item = cart.find((p) => p.productId === productId);
      if (!item) return;

      if (item.quantity > 1) {
        const updatedCart = cart.map((p) =>
          p.productId === productId
            ? { ...p, quantity: p.quantity - 1 }
            : p
        );
        set({ cart: updatedCart });
        await axios.put(`${API}/cart/${productId}`, { quantity: item.quantity - 1 });
      } else {
        // Если количество = 1 → удаляем
        const updatedCart = cart.filter((p) => p.productId !== productId);
        set({ cart: updatedCart });
        await axios.delete(`${API}/cart/${productId}`);
      }
    } catch (err) {
      console.error("Ошибка уменьшения количества:", err);
    }
  },

  removeFromCart: async (productId) => {
    try {
      const updatedCart = get().cart.filter((p) => p.productId !== productId);
      set({ cart: updatedCart });
      await axios.delete(`${API}/cart/${productId}`);
    } catch (err) {
      console.error("Ошибка удаления из корзины:", err);
    }
  },

  clearCart: async () => {
    try {
      await axios.delete(`${API}/cart`);
      set({ cart: [] });
    } catch (err) {
      console.error("Ошибка очистки корзины:", err);
    }
  },
}));
