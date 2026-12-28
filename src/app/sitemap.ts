import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import { blogPosts } from "@/data/blog";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1, lastModified },
    { url: absoluteUrl("/products"), changeFrequency: "weekly", priority: 0.95, lastModified },
    { url: absoluteUrl("/categories"), changeFrequency: "weekly", priority: 0.9, lastModified },
    { url: absoluteUrl("/brands"), changeFrequency: "monthly", priority: 0.85, lastModified },
    { url: absoluteUrl("/blog"), changeFrequency: "weekly", priority: 0.8, lastModified },
    { url: absoluteUrl("/services"), changeFrequency: "monthly", priority: 0.8, lastModified },
    { url: absoluteUrl("/branches"), changeFrequency: "monthly", priority: 0.75, lastModified },
    { url: absoluteUrl("/about"), changeFrequency: "yearly", priority: 0.7, lastModified },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.7, lastModified },
  ];

  const productRoutes = products.map((product) => ({
    url: absoluteUrl(`/order/${product.slug}`),
    changeFrequency: "weekly" as const,
    priority: 0.8,
    lastModified,
  }));

  const categoryRoutes = categories.map((category) => ({
    url: absoluteUrl(`/categories/${category.slug}`),
    changeFrequency: "weekly" as const,
    priority: category.parentId ? 0.65 : 0.75,
    lastModified,
  }));

  const brandRoutes = brands.map((brand) => ({
    url: absoluteUrl(`/brands/${brand.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
    lastModified,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
    lastModified: new Date(post.publishedAt),
  }));

  return [...staticRoutes, ...productRoutes, ...categoryRoutes, ...brandRoutes, ...blogRoutes];
}
