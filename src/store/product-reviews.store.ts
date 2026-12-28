"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ProductReview } from "@/models/product";

interface ProductReviewsState {
  byProductId: Record<string, ProductReview[]>;
  add: (productId: string, review: Omit<ProductReview, "id" | "createdAt">) => void;
}

export const useProductReviewsStore = create<ProductReviewsState>()(
  persist(
    (set, get) => ({
      byProductId: {},
      add: (productId, review) => {
        const entry: ProductReview = {
          ...review,
          id: `local-${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        const prev = get().byProductId[productId] ?? [];
        set({
          byProductId: {
            ...get().byProductId,
            [productId]: [entry, ...prev],
          },
        });
      },
    }),
    { name: "khorshid-product-reviews" },
  ),
);
