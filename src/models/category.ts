import type { ID } from "./common";

export interface Category {
  id: ID;
  slug: string;
  name: string;
  description: string;
  parentId: ID | null;
  image: string;
  productCount: number;
  featured?: boolean;
  icon: CategoryIcon;
}

export type CategoryIcon =
  | "faucet"
  | "basin"
  | "vanity"
  | "flush"
  | "toilet"
  | "shower"
  | "bathtub"
  | "mirror"
  | "accessory"
  | "hood"
  | "cooktop"
  | "oven"
  | "sink";
