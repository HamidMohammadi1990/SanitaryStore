import type { Finish, ID } from "./common";

export interface CartItem {
  productId: ID;
  slug: string;
  name: string;
  image: string;
  price: number;
  finish: Finish;
  quantity: number;
}
