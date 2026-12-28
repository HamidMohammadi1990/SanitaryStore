export type ID = string;

export type Finish =
  | "chrome"
  | "gold"
  | "matte-black"
  | "brushed"
  | "white"
  | "stainless";

export type SortKey =
  | "newest"
  | "popular"
  | "price-asc"
  | "price-desc"
  | "rating";

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
