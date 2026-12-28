const tomanFormatter = new Intl.NumberFormat("fa-IR");

export function formatPrice(amount: number): string {
  return `${tomanFormatter.format(amount)} تومان`;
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
