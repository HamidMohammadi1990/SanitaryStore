import type { Product } from "@/models";
import { ProductCard } from "./product-card";

export function ProductGrid({
  products,
  eagerImages = 0,
}: {
  products: Product[];
  /** تعداد کارت اول که بدون lazy-load تصویر بگیرند (معمولاً ۴ برای یک ردیف موبایل) */
  eagerImages?: number;
}) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          imageEager={eagerImages > 0 && index < eagerImages}
        />
      ))}
    </div>
  );
}
