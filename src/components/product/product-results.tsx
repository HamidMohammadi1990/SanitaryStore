import type { Product } from "@/models";
import type { SearchQuery } from "@/lib/search-params";
import { ProductGrid } from "@/components/product/product-grid";
import { Pagination, withPageParam } from "@/components/ui/pagination";
import { EmptyState } from "@/components/ui/empty-state";
import { pageCountOf } from "@/lib/search-params";

export function ProductResults({
  products,
  total,
  page,
  pageSize,
  pathname,
  searchParams,
  emptyTitle,
  emptyDescription,
}: {
  products: Product[];
  total: number;
  page: number;
  pageSize: number;
  pathname: string;
  searchParams: SearchQuery;
  emptyTitle: string;
  emptyDescription: string;
}) {
  if (!products.length) {
    return (
      <div className="mt-10">
        <EmptyState title={emptyTitle} description={emptyDescription} />
      </div>
    );
  }

  return (
    <div className="mt-6">
      <ProductGrid products={products} eagerImages={page === 1 ? 6 : 0} />
      <Pagination
        page={page}
        pageCount={pageCountOf(total, pageSize)}
        total={total}
        pageSize={pageSize}
        hrefFor={(p) => withPageParam(pathname, searchParams, p)}
      />
    </div>
  );
}
