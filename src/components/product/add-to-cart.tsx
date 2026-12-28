"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Minus, Plus, ShoppingBag, Wrench } from "lucide-react";
import type { Finish, Product } from "@/models";
import { FINISH_LABELS } from "@/lib/constants";
import { useCartStore } from "@/store/cart.store";
import { cn } from "@/lib/cn";

const FINISH_SWATCH: Partial<Record<Finish, string>> = {
  chrome: "bg-linear-to-br from-slate-200 via-white to-slate-400",
  gold: "bg-linear-to-br from-[#e8d5a3] via-[#c4a35a] to-[#8d6b2a]",
  "matte-black": "bg-linear-to-br from-zinc-700 to-zinc-950",
  brushed: "bg-linear-to-br from-zinc-300 to-zinc-500",
  white: "bg-white border border-[var(--line)]",
  stainless: "bg-linear-to-br from-gray-300 to-gray-400",
};

export function AddToCart({ product }: { product: Product }) {
  const router = useRouter();
  const add = useCartStore((state) => state.add);
  const [finish, setFinish] = useState<Finish>(product.finishes[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    add(product, finish, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  }

  return (
    <div className="product-buy space-y-5">
      <div>
        <p className="mb-3 text-xs font-semibold text-foreground">انتخاب فینیش</p>
        <div className="flex flex-wrap gap-2">
          {product.finishes.map((item) => {
            const active = finish === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFinish(item)}
                className={cn(
                  "product-buy__finish inline-flex items-center gap-2 rounded-2xl border px-3 py-2 text-xs font-medium transition",
                  active
                    ? "border-gold bg-gold/12 text-gold-deep shadow-[0_0_0_1px_color-mix(in_srgb,var(--color-gold)_35%,transparent)] dark:text-gold-soft"
                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-gold/35 hover:text-foreground",
                )}
              >
                <span
                  className={cn(
                    "size-4 shrink-0 rounded-full ring-1 ring-black/10",
                    FINISH_SWATCH[item] ?? "bg-[var(--surface-2)]",
                  )}
                  aria-hidden
                />
                {FINISH_LABELS[item]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="product-buy__qty" aria-label="تعداد">
        <button
          type="button"
          className="product-buy__qty-btn"
          onClick={() => setQuantity((n) => Math.max(1, n - 1))}
          aria-label="کم کردن"
        >
          <Minus className="size-4" aria-hidden />
        </button>
        <span className="product-buy__qty-value">{quantity}</span>
        <button
          type="button"
          className="product-buy__qty-btn"
          onClick={() => setQuantity((n) => n + 1)}
          aria-label="افزودن"
        >
          <Plus className="size-4" aria-hidden />
        </button>
      </div>

      <div className="product-buy__stack">
        <button
          type="button"
          disabled={!product.inStock}
          onClick={handleAdd}
          className={cn("product-buy__cta product-buy__cta--cart", added && "product-buy__cta--success")}
        >
          {added ? (
            <Check className="size-4 shrink-0" aria-hidden />
          ) : (
            <ShoppingBag className="size-4 shrink-0" aria-hidden />
          )}
          <span>{added ? "به سبد اضافه شد" : product.inStock ? "افزودن به سبد خرید" : "ناموجود"}</span>
        </button>

        <button
          type="button"
          onClick={() => router.push(`/services?product=${product.slug}`)}
          className="product-buy__cta product-buy__cta--install"
        >
          <Wrench className="size-4 shrink-0" aria-hidden />
          <span>درخواست نصب</span>
        </button>
      </div>
    </div>
  );
}