const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export function toEnglishDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (digit) => String(FA_DIGITS.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String(AR_DIGITS.indexOf(digit)));
}

export function normalizeMobile(value: string): string {
  return toEnglishDigits(value).replace(/[\s-]/g, "");
}

export function isIranMobile(value: string): boolean {
  return /^09\d{9}$/.test(normalizeMobile(value));
}

export function formatMobileDisplay(value: string): string {
  const digits = normalizeMobile(value);
  if (!/^09\d{9}$/.test(digits)) return value;
  const fa = digits.replace(/\d/g, (d) => FA_DIGITS[Number(d)] ?? d);
  return `${fa.slice(0, 4)} ${fa.slice(4, 7)} ${fa.slice(7)}`;
}
