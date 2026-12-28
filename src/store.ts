import { create } from "zustand";
import { OrderItem } from "./types";
import { Product } from "./generated/prisma/client";
import { MIN_ITEMS, MAX_ITEMS } from "./constants";
interface Store {
  order: OrderItem[];
  mobileTab: "menu" | "order";
  setMobileTab: (tab: "menu" | "order") => void;
  addToOrder: (product: Product) => void;
  increaseQuantity: (id: Product["id"]) => void;
  decreaseQuantity: (id: Product["id"]) => void;
  removeItem: (id: Product["id"]) => void;
  clearOrder: () => void;
}

export const useStore = create<Store>((set, get) => ({
  order: [],
  mobileTab: "menu",
  setMobileTab: (tab) => set({ mobileTab: tab }),

  addToOrder: (product) => {
    let order: OrderItem[] = [];

    if (get().order.find((item) => item.id === product.id)) {
      order = get().order.map((item) =>
        item.id === product.id && item.quantity < MAX_ITEMS
          ? {
              ...item,
              quantity: item.quantity + 1,
              subtotal: item.price * (item.quantity + 1),
            }
          : item,
      );
    } else {
      order = [
        ...get().order,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          subtotal: product.price,
        },
      ];
    }

    set({ order: order });
  },

  increaseQuantity: (id) => {
    set((state) => ({
      order: state.order.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity < MAX_ITEMS ? item.quantity + 1 : MAX_ITEMS,
              subtotal:
                item.quantity < MAX_ITEMS
                  ? item.price * (item.quantity + 1)
                  : item.price * MAX_ITEMS,
            }
          : item,
      ),
    }));
  },

  decreaseQuantity: (id) => {
    set((state) => ({
      order: state.order.map((item) =>
        item.id === id && item.quantity > MIN_ITEMS
          ? {
              ...item,
              quantity: item.quantity - 1,
              subtotal: item.price * (item.quantity - 1),
            }
          : item,
      ),
    }));
  },

  removeItem: (id) => {
    set((state) => ({
      order: state.order.filter((item) => item.id !== id),
    }));
  },

  clearOrder: () => {
    set(() => ({
      order: [],
    }));
  },
}));
