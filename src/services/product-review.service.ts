import { getReviewsForProduct } from "@/data/product-reviews";
import type { ProductReview } from "@/models/product";

export async function getProductReviews(slug: string): Promise<ProductReview[]> {
  return getReviewsForProduct(slug);
}