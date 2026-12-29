import { STORIES } from "@/data/stories";
import { AdminTable, AdminTd } from "@/components/admin/admin-table";
import { formatDate, formatNumber } from "@/lib/format";

export default function AdminStoriesPage() {
  return (
    <div className="space-y-4">
      <p className="text-xs text-[var(--muted)]">{STORIES.length} استوری</p>
      <AdminTable columns={["عنوان", "نویسنده", "اسلاید", "لایک پایه", "تاریخ"]}>
        {STORIES.map((story) => (
          <tr key={story.id} className="hover:bg-[var(--surface-2)]/60">
            <AdminTd className="font-medium">{story.title}</AdminTd>
            <AdminTd>{story.authorName}</AdminTd>
            <AdminTd>{formatNumber(story.slides.length)}</AdminTd>
            <AdminTd>{formatNumber(story.baseLikeCount)}</AdminTd>
            <AdminTd>{formatDate(story.publishedAt)}</AdminTd>
          </tr>
        ))}
      </AdminTable>
    </div>
  );
}