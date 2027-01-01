import Link from "next/link";
import type { Product } from "@/models";
import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import { Rating } from "@/components/ui/rating";
import { WishlistButton } from "./wishlist-button";
import { brands } from "@/data/brands";
import { AppImage } from "@/components/media/app-image";
import { cn } from "@/lib/cn";

export function ProductCard({
  product,
  imageEager,
  variant = "default",
}: {
  product: Product;
  imageEager?: boolean;
  variant?: "default" | "compact";
}) {
  const brand = brands.find((item) => item.id === product.brandId);
  const compact = variant === "compact";

  return (
    <article className="soft-card soft-card-lift group relative flex h-full flex-col overflow-hidden">
      <div className={cn("relative overflow-hidden", compact ? "aspect-[5/4]" : "aspect-[4/5]")}>
        <Link href={`/order/${product.slug}`} className="absolute inset-0 block">
          <AppImage
            src={product.images[0]}
            alt={product.name}
            className="absolute inset-0"
            sizes="(max-width: 768px) 50vw, 25vw"
            eager={imageEager}
            imageClassName="group-hover:scale-105 duration-700"
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </Link>
        <div className="pointer-events-none absolute top-3 right-3 z-10 flex flex-col gap-1.5">
          {product.isNew ? <Badge>جدید</Badge> : null}
          {product.isBestSeller ? (
            <Badge className="bg-ink text-gold-soft dark:bg-gold dark:text-ink">پرفروش</Badge>
          ) : null}
          {!product.inStock ? <Badge className="bg-stone text-ink">ناموجود</Badge> : null}
        </div>
        <WishlistButton productId={product.id} className="absolute top-3 left-3 z-10" />
      </div>
      <div className={cn("flex flex-1 flex-col", compact ? "gap-1.5 p-3.5 sm:p-4" : "gap-2 p-5")}>
        <p
          className={cn(
            "text-gold-deep uppercase dark:text-gold-soft",
            compact ? "text-[10px] tracking-[0.14em]" : "text-[11px] tracking-[0.18em]",
          )}
        >
          {brand?.nameEn}
        </p>
        <Link
          href={`/order/${product.slug}`}
          className={cn(
            "heading-display text-sm leading-snug",
            compact ? "line-clamp-1" : "line-clamp-2 leading-6",
          )}
        >
          {product.name}
        </Link>
        {compact ? null : (
          <p className="line-clamp-2 text-xs leading-5 text-[var(--muted)]">{product.shortDescription}</p>
        )}
        <div className={cn("mt-auto flex items-end justify-between gap-2", compact ? "pt-2" : "gap-3 pt-4")}>
          <Price amount={product.price} compareAt={product.compareAtPrice} />
          <Rating value={product.rating} />
        </div>
      </div>
    </article>
  );
}