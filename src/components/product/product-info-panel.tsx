import { CheckCircle2, Package, Shield, Truck } from "lucide-react";
import type { Product } from "@/models/product";
import { Price } from "@/components/ui/price";
import { Rating } from "@/components/ui/rating";
import { Badge } from "@/components/ui/badge";
import { AddToCart } from "@/components/product/add-to-cart";
import { formatNumber } from "@/lib/format";

function discountPercent(price: number, compareAt?: number) {
  if (!compareAt || compareAt <= price) return null;
  return Math.round((1 - price / compareAt) * 100);
}

function ProductPriceBlock({
  product,
  discount,
}: {
  product: Product;
  discount: number | null;
}) {
  return (
    <div className="product-buy-col__price">
      {discount ? (
        <span className="mb-1 inline-block text-xs font-semibold text-rose-600 dark:text-rose-300">
          {formatNumber(discount)}٪ تخفیف
        </span>
      ) : null}
      <Price amount={product.price} compareAt={product.compareAtPrice} className="text-[1.65rem]" />
      <p className="mt-1 text-[11px] text-[var(--muted)]">قیمت برای یک عدد · شامل مالیات</p>
    </div>
  );
}

export function ProductInfoPanel({ product }: { product: Product }) {
  const discount = discountPercent(product.price, product.compareAtPrice);

  return (
    <aside className="product-buy-col">
      <div className="product-buy-col__badges flex flex-wrap items-center gap-2">
        {product.isNew ? <Badge>جدید</Badge> : null}
        {product.isBestSeller ? (
          <Badge className="bg-ink text-gold-soft dark:bg-gold dark:text-ink">پرفروش</Badge>
        ) : null}
        <span
          className={
            product.inStock
              ? "inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300"
              : "text-xs text-[var(--muted)]"
          }
        >
          {product.inStock ? (
            <>
              <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden />
              موجود در انبار
            </>
          ) : (
            "ناموجود موقت"
          )}
        </span>
      </div>

      <h1 className="product-buy-col__title heading-display font-display text-[1.45rem] leading-snug sm:text-[2rem]">
        {product.name}
      </h1>

      <ProductPriceBlock product={product} discount={discount} />

      <div className="product-buy-col__rating flex flex-wrap items-center gap-x-4 gap-y-2">
        <Rating value={product.rating} count={product.reviewCount} />
        {product.tags.length ? (
          <p className="text-xs text-[var(--muted)]">{product.tags.join(" · ")}</p>
        ) : null}
      </div>

      <p className="product-buy-col__desc text-sm leading-7 text-[var(--muted)]">{product.shortDescription}</p>

      <div className="product-buy-col__buy w-full">
        <AddToCart product={product} />
      </div>

      <ul className="product-trust-row" aria-label="ضمانت خرید">
        <li>
          <Package className="size-4 text-gold" aria-hidden />
          ارسال سریع
        </li>
        <li>
          <Shield className="size-4 text-gold" aria-hidden />
          {formatNumber(product.warrantyMonths)} ماه گارانتی
        </li>
        <li>
          <Truck className="size-4 text-gold" aria-hidden />
          بسته‌بندی ایمن
        </li>
        <li>
          <CheckCircle2 className="size-4 text-gold" aria-hidden />
          ساخت {product.origin}
        </li>
      </ul>
    </aside>
  );
}