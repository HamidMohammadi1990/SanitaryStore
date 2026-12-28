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
