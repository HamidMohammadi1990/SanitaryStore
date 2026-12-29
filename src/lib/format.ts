const tomanFormatter = new Intl.NumberFormat("fa-IR");

export function formatPrice(amount: number): string {
  return `${tomanFormatter.format(amount)} تومان`;
}

/** مبلغ بزرگ داشبورد — میلیون / میلیارد تومان */
export function formatCompactToman(amount: number): string {
  if (amount >= 1_000_000_000) {
    const billions = amount / 1_000_000_000;
    const rounded = billions >= 10 ? Math.round(billions) : Math.round(billions * 10) / 10;
    return `${tomanFormatter.format(rounded)} میلیارد تومان`;
  }
  if (amount >= 1_000_000) {
    const millions = amount / 1_000_000;
    const rounded = millions >= 10 ? Math.round(millions) : Math.round(millions * 10) / 10;
    return `${tomanFormatter.format(rounded)} میلیون تومان`;
  }
  return formatPrice(amount);
}

export function formatNumber(value: number): string {
  return tomanFormatter.format(value);
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}
