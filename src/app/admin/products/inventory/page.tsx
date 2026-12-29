import Link from "next/link";
import { products } from "@/data/products";
import { AdminTable, AdminTd } from "@/components/admin/admin-table";
import { formatNumber, formatPrice } from "@/lib/format";

export default function AdminInventoryPage() {
  const out = products.filter((item) => !item.inStock);
  const inn = products.filter((item) => item.inStock);

  return (
    <div className="space-y-6">
      <p className="text-xs text-[var(--muted)]">
        {formatNumber(inn.length)} موجود · {formatNumber(out.length)} ناموجود — نمایشی
      </p>
      <section>
        <h2 className="mb-3 text-sm font-semibold">ناموجود</h2>
        <AdminTable columns={["محصول", "قیمت", "مشاهده"]}>
          {out.map((product) => (
            <tr key={product.id} className="hover:bg-[var(--surface-2)]/60">
              <AdminTd className="font-medium">{product.name}</AdminTd>
              <AdminTd>{formatPrice(product.price)}</AdminTd>
              <AdminTd>
                <Link
                  href={`/order/${product.slug}`}
                  className="text-xs text-gold-deep hover:underline dark:text-gold-soft"
                >
                  صفحه فروش
                </Link>
              </AdminTd>
            </tr>
          ))}
        </AdminTable>
      </section>
    </div>
  );
}
