import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { AdminTable, AdminTd } from "@/components/admin/admin-table";
import { formatDate } from "@/lib/format";

export default function AdminBlogPage() {
  return (
    <div className="space-y-4">
      <p className="text-xs text-[var(--muted)]">{blogPosts.length} مطلب مجله</p>
      <AdminTable columns={["عنوان", "دسته", "نویسنده", "تاریخ", "مشاهده"]}>
        {blogPosts.map((post) => (
          <tr key={post.id} className="hover:bg-[var(--surface-2)]/60">
            <AdminTd className="max-w-[18rem] font-medium">{post.title}</AdminTd>
            <AdminTd>{post.category}</AdminTd>
            <AdminTd>{post.author}</AdminTd>
            <AdminTd>{formatDate(post.publishedAt)}</AdminTd>
            <AdminTd>
              <Link
                href={`/blog/${post.slug}`}
                className="text-xs text-gold-deep hover:underline dark:text-gold-soft"
              >
                در سایت
              </Link>
            </AdminTd>
          </tr>
        ))}
      </AdminTable>
    </div>
  );
}