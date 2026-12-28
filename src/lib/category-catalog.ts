/** گروه‌بندی نمایشی دسته‌ها در صفحهٔ /categories */
export const CATEGORY_FAMILY_BATH_IDS = [
  "faucets",
  "basins",
  "vanities",
  "flush-tanks",
  "toilets",
  "showers",
  "bathtubs",
  "mirrors",
  "accessories",
] as const;

export const CATEGORY_FAMILY_KITCHEN_IDS = ["hoods", "cooktops", "ovens", "sinks"] as const;

export const CATEGORY_FAMILIES = [
  {
    id: "bath",
    title: "سرویس و حمام",
    description:
      "همه‌چیز برای سرویس مهمان، مستر و نیم‌بهداش: از شیر تا روشویی، فلاش تانک، دوش و آینه.",
    categoryIds: CATEGORY_FAMILY_BATH_IDS,
  },
  {
    id: "kitchen",
    title: "آشپزخانه",
    description: "تجهیزات توکار و روکار آشپزخانه؛ هود، گاز، فر و سینک با برندهای داتیس، کن و اخوان.",
    categoryIds: CATEGORY_FAMILY_KITCHEN_IDS,
  },
] as const;