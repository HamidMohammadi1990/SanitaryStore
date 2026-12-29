import { categories } from "@/data/categories";
import { AdminTable, AdminTd } from "@/components/admin/admin-table";
import { formatNumber } from "@/lib/format";

export default function AdminCategoriesPage() {
  const byId = new Map(categories.map((item) => [item.id, item]));

  return (
    <div className="space-y-4">
      <p className="text-xs text-[var(--muted)]">{formatNumber(categories.length)} دسته و زیردسته</p>
      <AdminTable columns={["نام", "اسلاگ", "والد", "تعداد محصول"]}>
        {categories.map((item) => {
          const parent = item.parentId ? byId.get(item.parentId) : undefined;
          return (
            <tr key={item.id} className="hover:bg-[var(--surface-2)]/60">
              <AdminTd className="font-medium">{item.name}</AdminTd>
              <AdminTd className="font-mono text-xs" dir="ltr">
                {item.slug}
              </AdminTd>
              <AdminTd>{parent?.name ?? "—"}</AdminTd>
              <AdminTd>{formatNumber(item.productCount)}</AdminTd>
            </tr>
          );
        })}
      </AdminTable>
    </div>
  );
}