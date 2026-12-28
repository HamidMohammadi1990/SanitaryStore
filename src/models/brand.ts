import type { ID } from "./common";

export interface Brand {
  id: ID;
  slug: string;
  name: string;
  nameEn: string;
  country: string;
  description: string;
  specialty: string;
  founded: number;
  productCount: number;
  featured: boolean;
  /** تصویر نماینده برند — public/images/brands */
  image: string;
}
