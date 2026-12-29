import { formatNumber } from "@/lib/format";
import { products } from "@/data/products";
import { brands } from "@/data/brands";
import { categories } from "@/data/categories";
import { blogPosts } from "@/data/blog";
import { STORIES } from "@/data/stories";
import { branches } from "@/data/branches";
import { getReviewsForProduct } from "@/data/product-reviews";

export type DashboardPoint = { label: string; value: number; orders: number };
export type DashboardSlice = { label: string; value: number; color: string };
export type DashboardBar = { label: string; value: number; hint: string };
export type DashboardProductRow = {
  id: string;
  name: string;
  slug: string;
  price: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
};
export type DashboardReview = {
  id: string;
  authorName: string;
  title: string;
  rating: number;
  productName: string;
  slug: string;
  createdAt: string;
};

export type AdminDashboardData = {
  kpis: {
    revenue: { value: number; delta: number };
    orders: { value: number; delta: number };
    catalogValue: number;
    products: number;
    inStock: number;
    outOfStock: number;
    avgRating: number;
    reviews: number;
    brands: number;
    branches: number;
    blog: number;
    stories: number;
  };
  weekly: DashboardPoint[];
  stockSlices: DashboardSlice[];
  categorySlices: DashboardSlice[];
  brandBars: DashboardBar[];
  topProducts: DashboardProductRow[];
  lowStock: DashboardProductRow[];
  reviews: DashboardReview[];
};

const CATEGORY_COLORS = ["#c4a35a", "#8d6b2a", "#6f675c", "#2a241e", "#e6d3a3", "#a8873f"];

function deltaPct(current: number, previous: number) {
  if (!previous) return 0;
  return Math.round(((current - previous) / previous) * 1000) / 10;
}

export function buildAdminDashboard(): AdminDashboardData {
  const inStock = products.filter((item) => item.inStock).length;
  const outOfStock = products.length - inStock;
  const catalogValue = products.reduce((sum, item) => sum + item.price, 0);
  const avgPrice = catalogValue / Math.max(products.length, 1);
  const reviews = products.reduce((sum, item) => sum + item.reviewCount, 0);
  const ratingWeight = products.reduce((sum, item) => sum + item.rating * item.reviewCount, 0);
  const avgRating = reviews ? Math.round((ratingWeight / reviews) * 10) / 10 : 0;

  const weekly: DashboardPoint[] = Array.from({ length: 12 }, (_, index) => {
    const t = index / 11;
    const season = 0.78 + 0.22 * Math.sin(index * 0.72 + 0.4);
    const ramp = 0.82 + t * 0.28;
    const bump = index === 8 || index === 9 ? 1.16 : 1;
    const revenue = Math.round(catalogValue * 0.018 * season * ramp * bump);
    const orders = Math.max(4, Math.round(revenue / avgPrice));
    return {
      label: `هفته ${formatNumber(index + 1)}`,
      value: revenue,
      orders,
    };
  });

  const last = weekly[weekly.length - 1];
  const prev = weekly[weekly.length - 2];
  const revenueTotal = weekly.reduce((sum, item) => sum + item.value, 0);
  const ordersTotal = weekly.reduce((sum, item) => sum + item.orders, 0);

  const byBrand = new Map<string, { count: number; value: number }>();
  for (const product of products) {
    const current = byBrand.get(product.brandId) ?? { count: 0, value: 0 };
    current.count += 1;
    current.value += product.price;
    byBrand.set(product.brandId, current);
  }

  const brandBars: DashboardBar[] = [...byBrand.entries()]
    .map(([id, stats]) => {
      const brand = brands.find((item) => item.id === id);
      return {
        label: brand?.name ?? id,
        value: stats.count,
        hint: `${formatNumber(stats.count)} کالا`,
      };
    })
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  const roots = categories.filter((item) => !item.parentId);
  const byCategory = new Map<string, number>();
  for (const product of products) {
    byCategory.set(product.categoryId, (byCategory.get(product.categoryId) ?? 0) + 1);
  }

  const rankedCategories = roots
    .map((root) => ({
      label: root.name,
      value: byCategory.get(root.id) ?? 0,
    }))
    .filter((item) => item.value > 0)
    .sort((a, b) => b.value - a.value);

  const topCategories = rankedCategories.slice(0, 5);
  const otherCount = rankedCategories.slice(5).reduce((sum, item) => sum + item.value, 0);
  const categorySlices: DashboardSlice[] = [
    ...topCategories.map((item, index) => ({
      ...item,
      color: CATEGORY_COLORS[index % CATEGORY_COLORS.length],
    })),
    ...(otherCount
      ? [{ label: "سایر", value: otherCount, color: CATEGORY_COLORS[5] }]
      : []),
  ];

  const stockSlices: DashboardSlice[] = [
    { label: "موجود", value: inStock, color: "#c4a35a" },
    { label: "ناموجود", value: outOfStock, color: "#6f675c" },
  ];

  const topProducts: DashboardProductRow[] = [...products]
    .sort((a, b) => b.reviewCount - a.reviewCount || b.rating - a.rating)
    .slice(0, 6)
    .map((item) => ({
      id: item.id,
      name: item.name,
      slug: item.slug,
      price: item.price,
      rating: item.rating,
      reviewCount: item.reviewCount,
      inStock: item.inStock,
    }));

  const lowStock: DashboardProductRow[] = products
    .filter((item) => !item.inStock)
    .map((item) => ({
      id: item.id,
      name: item.name,
      slug: item.slug,
      price: item.price,
      rating: item.rating,
      reviewCount: item.reviewCount,
      inStock: item.inStock,
    }));

  const seen = new Set<string>();
  const reviewRows: DashboardReview[] = [];
  for (const product of products.slice(0, 8)) {
    for (const review of getReviewsForProduct(product.slug)) {
      if (seen.has(review.id)) continue;
      seen.add(review.id);
      reviewRows.push({
        id: review.id,
        authorName: review.authorName,
        title: review.title,
        rating: review.rating,
        productName: product.name,
        slug: product.slug,
        createdAt: review.createdAt,
      });
    }
  }
  reviewRows.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));

  return {
    kpis: {
      revenue: { value: revenueTotal, delta: deltaPct(last.value, prev.value) },
      orders: { value: ordersTotal, delta: deltaPct(last.orders, prev.orders) },
      catalogValue,
      products: products.length,
      inStock,
      outOfStock,
      avgRating,
      reviews,
      brands: brands.length,
      branches: branches.length,
      blog: blogPosts.length,
      stories: STORIES.length,
    },
    weekly,
    stockSlices,
    categorySlices,
    brandBars,
    topProducts,
    lowStock,
    reviews: reviewRows.slice(0, 5),
  };
}
