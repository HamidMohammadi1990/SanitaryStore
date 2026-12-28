"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Finish, Product } from "@/models";

interface CartState {
  items: CartItem[];
  add: (product: Product, finish: Finish, quantity?: number) => void;
  remove: (productId: string, finish: Finish) => void;
  setQuantity: (productId: string, finish: Finish, quantity: number) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (product, finish, quantity = 1) => {
        const items = [...get().items];
        const index = items.findIndex(
          (item) => item.productId === product.id && item.finish === finish,
        );
        if (index >= 0) {
          items[index] = {
            ...items[index],
            quantity: items[index].quantity + quantity,
          };
        } else {
          items.push({
            productId: product.id,
            slug: product.slug,
            name: product.name,
            image: product.images[0],
            price: product.price,
            finish,
            quantity,
          });
        }
        set({ items });
      },
      remove: (productId, finish) =>
        set({
          items: get().items.filter(
            (item) => !(item.productId === productId && item.finish === finish),
          ),
        }),
      setQuantity: (productId, finish, quantity) => {
        if (quantity <= 0) {
          get().remove(productId, finish);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.productId === productId && item.finish === finish
              ? { ...item, quantity }
              : item,
          ),
        });
      },
      clear: () => set({ items: [] }),
    }),
    { name: "khorshid-cart" },
  ),
);

export function selectCartCount(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function selectCartTotal(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
