import Link from "next/link";
import { products } from "@/data/products";
import { brands } from "@/data/brands";
import { AdminTable, AdminTd } from "@/components/admin/admin-table";
import { formatPrice } from "@/lib/format";

export default function AdminProductsPage() {
  return (
    <div className="space-y-4">
      <p className="text-xs text-[var(--muted)]">
        {products.length} محصول در کاتالوگ نمایشی — ویرایش از این پنل به API متصل نیست.
      </p>
      <AdminTable columns={["محصول", "برند", "قیمت", "وضعیت", "مشاهده"]}>
        {products.map((product) => {
          const brand = brands.find((item) => item.id === product.brandId);
          return (
            <tr key={product.id} className="hover:bg-[var(--surface-2)]/60">
              <AdminTd className="max-w-[16rem] font-medium">{product.name}</AdminTd>
              <AdminTd>{brand?.name ?? "—"}</AdminTd>
              <AdminTd>{formatPrice(product.price)}</AdminTd>
              <AdminTd>
                <span
                  className={
                    product.inStock
                      ? "text-emerald-700 dark:text-emerald-300"
                      : "text-[var(--muted)]"
                  }
                >
                  {product.inStock ? "موجود" : "ناموجود"}
                </span>
              </AdminTd>
              <AdminTd>
                <Link
                  href={`/order/${product.slug}`}
                  className="text-xs text-gold-deep hover:underline dark:text-gold-soft"
                >
                  صفحه فروش
                </Link>
              </AdminTd>
            </tr>
          );
        })}
      </AdminTable>
    </div>
  );
}