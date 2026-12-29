import type { ReactNode } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  BookOpen,
  Images,
  MapPin,
  Package,
  ShoppingBag,
  Star,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AdminAreaChart, AdminBarList, AdminDonut, TrendBadge } from "@/components/admin/admin-charts";
import { AdminTable, AdminTd } from "@/components/admin/admin-table";
import { formatCompactToman, formatDate, formatNumber, formatPrice } from "@/lib/format";
import type { AdminDashboardData } from "@/lib/admin-dashboard-stats";
import { cn } from "@/lib/cn";

export function AdminDashboard({ data }: { data: AdminDashboardData }) {
  const { kpis } = data;
  const stockPct = Math.round((kpis.inStock / Math.max(kpis.products, 1)) * 100);

  return (
    <div className="space-y-6">
      <p className="text-xs leading-6 text-[var(--muted)]">
        آمار کاتالوگ از داده‌های فروشگاه است. فروش و سفارش‌ها نمایشی‌اند تا شکل پنل مشخص باشد.
      </p>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi
          icon={Wallet}
          label="فروش ۱۲ هفته"
          value={formatCompactToman(kpis.revenue.value)}
          hint="نسبت به هفته قبل"
          delta={kpis.revenue.delta}
        />
        <Kpi
          icon={ShoppingBag}
          label="سفارش نمایشی"
          value={formatNumber(kpis.orders.value)}
          hint="مجموع ۱۲ هفته"
          delta={kpis.orders.delta}
        />
        <Kpi
          icon={Package}
          label="ارزش کاتالوگ"
          value={formatCompactToman(kpis.catalogValue)}
          hint={`${formatNumber(kpis.inStock)} موجود از ${formatNumber(kpis.products)}`}
        />
        <Kpi
          icon={Star}
          label="میانگین امتیاز"
          value={formatNumber(kpis.avgRating)}
          hint={`${formatNumber(kpis.reviews)} نظر ثبت‌شده`}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <MiniStat icon={MapPin} label="شعب" value={formatNumber(kpis.branches)} href="/branches" />
        <MiniStat icon={BookOpen} label="مطالب بلاگ" value={formatNumber(kpis.blog)} href="/admin/blog" />
        <MiniStat icon={Images} label="استوری" value={formatNumber(kpis.stories)} href="/admin/stories" />
        <MiniStat
          icon={AlertTriangle}
          label="ناموجود"
          value={formatNumber(kpis.outOfStock)}
          href="/admin/products/inventory"
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Panel title="روند فروش" className="xl:col-span-2">
          <AdminAreaChart points={data.weekly} />
        </Panel>
        <Panel title="ترکیب کاتالوگ">
          <AdminDonut slices={data.categorySlices} caption="کالا" />
        </Panel>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="موجودی انبار" action={<Link className="text-xs text-gold-deep hover:underline dark:text-gold-soft" href="/admin/products/inventory">جزئیات</Link>}>
          <AdminDonut slices={data.stockSlices} caption={`${formatNumber(stockPct)}٪ موجود`} />
        </Panel>
        <Panel title="کالا در هر برند" action={<Link className="text-xs text-gold-deep hover:underline dark:text-gold-soft" href="/admin/products">کاتالوگ</Link>}>
          <AdminBarList items={data.brandBars} />
        </Panel>
      </div>

      <div className="grid gap-4 xl:grid-cols-5">
        <Panel
          title="پرفروش‌ترین‌ها از نظر نظر"
          className="xl:col-span-3"
          action={<Link className="text-xs text-gold-deep hover:underline dark:text-gold-soft" href="/admin/products">همه</Link>}
        >
          <AdminTable columns={["محصول", "امتیاز", "نظر", "قیمت", "وضعیت"]}>
            {data.topProducts.map((product) => (
              <tr key={product.id} className="hover:bg-[var(--surface-2)]/60">
                <AdminTd className="max-w-[16rem] font-medium">
                  <Link href={`/order/${product.slug}`} className="hover:text-gold-deep dark:hover:text-gold-soft">
                    {product.name}
                  </Link>
                </AdminTd>
                <AdminTd>{formatNumber(product.rating)}</AdminTd>
                <AdminTd>{formatNumber(product.reviewCount)}</AdminTd>
                <AdminTd>{formatPrice(product.price)}</AdminTd>
                <AdminTd>
                  <StockBadge inStock={product.inStock} />
                </AdminTd>
              </tr>
            ))}
          </AdminTable>
        </Panel>

        <Panel title="هشدار موجودی" className="xl:col-span-2">
          {data.lowStock.length ? (
            <ul className="space-y-2.5">
              {data.lowStock.map((item) => (
                <li key={item.id} className="rounded-xl bg-[var(--surface-2)] px-3 py-2.5">
                  <p className="text-sm font-medium">{item.name}</p>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-[var(--muted)]">
                    <span>{formatPrice(item.price)}</span>
                    <Link href={`/order/${item.slug}`} className="text-gold-deep hover:underline dark:text-gold-soft">
                      صفحه فروش
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[var(--muted)]">همه کالاها موجودند.</p>
          )}
        </Panel>
      </div>

      <Panel title="آخرین نظرها">
        <ul className="divide-y divide-[var(--line)]">
          {data.reviews.map((review) => (
            <li key={review.id} className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-sm font-medium">{review.title}</p>
                <p className="mt-0.5 text-xs text-[var(--muted)]">
                  {review.authorName} · {review.productName}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3 text-xs text-[var(--muted)]">
                <span className="text-gold-deep dark:text-gold-soft">{formatNumber(review.rating)} / ۵</span>
                <span>{formatDate(review.createdAt)}</span>
              </div>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

function Panel({
  title,
  action,
  className,
  children,
}: {
  title: string;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={cn("rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5", className)}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Kpi({
  icon: Icon,
  label,
  value,
  hint,
  delta,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  hint?: string;
  delta?: number;
}) {
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
      <div className="flex items-start justify-between gap-2">
        <span className="grid size-9 place-items-center rounded-xl bg-gold/20 text-gold-deep dark:text-gold-soft">
          <Icon className="size-4" aria-hidden />
        </span>
        {delta != null ? <TrendBadge delta={delta} /> : null}
      </div>
      <p className="mt-3 text-xs text-[var(--muted)]">{label}</p>
      <p className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">{value}</p>
      {hint ? <p className="mt-1 text-[11px] text-[var(--muted)]">{hint}</p> : null}
    </div>
  );
}

function MiniStat({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-3 py-3 transition hover:border-gold/40"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[var(--surface-2)] text-gold-deep dark:text-gold-soft">
        <Icon className="size-4" aria-hidden />
      </span>
      <span>
        <span className="block text-[11px] text-[var(--muted)]">{label}</span>
        <span className="text-sm font-semibold">{value}</span>
      </span>
    </Link>
  );
}

function StockBadge({ inStock }: { inStock: boolean }) {
  return (
    <span
      className={
        inStock
          ? "rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-800 dark:text-emerald-300"
          : "rounded-md bg-[var(--surface-2)] px-2 py-0.5 text-[11px] text-[var(--muted)]"
      }
    >
      {inStock ? "موجود" : "ناموجود"}
    </span>
  );
}
