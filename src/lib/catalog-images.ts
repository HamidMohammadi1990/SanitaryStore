/**
 * تصاویر کاتالوگ — فایل‌های لوکال در public/images/stock
 * برای به‌روزرسانی: npm run images:sync
 */
export const catalogImage = {
  faucet: "/images/stock/faucet.jpg",
  faucetWall: "/images/stock/faucet-wall.jpg",
  finishBlack: "/images/stock/finish-black.jpg",
  finishGold: "/images/stock/finish-gold.jpg",
  hoodAngled: "/images/stock/hood-angled.jpg",
  basin: "/images/stock/basin.jpg",
  basinCeramic: "/images/stock/basin-ceramic.jpg",
  basinStone: "/images/stock/basin-stone.jpg",
  basinVanity: "/images/stock/basin-vanity.jpg",
  bathLux: "/images/stock/bath-luxury.jpg",
  bathMod: "/images/stock/bath-modern.jpg",
  shower: "/images/stock/shower.jpg",
  toilet: "/images/stock/toilet.jpg",
  flushWallhung: "/images/stock/flush-wallhung.jpg",
  flushPlate: "/images/stock/flush-plate.jpg",
  flushInstall: "/images/stock/flush-install.jpg",
  kitchen: "/images/stock/kitchen.jpg",
  cooktop: "/images/stock/cooktop.jpg",
  oven: "/images/stock/oven.jpg",
  sink: "/images/stock/sink.jpg",
  interior: "/images/stock/interior.jpg",
  mirror: "/images/stock/mirror.jpg",
  hero: "/images/stock/hero.jpg",
} as const;

export type CatalogImageKey = keyof typeof catalogImage;

export function stock(key: CatalogImageKey): string {
  return catalogImage[key];
}
