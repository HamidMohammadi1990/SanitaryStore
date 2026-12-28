# خورشید — فروشگاه لوازم بهداشتی

فرانت‌اند فروشگاه تخصصی شیرآلات، روشویی، فلاش تانک، سنگ توالت، هود، گاز رومیزی و فر توکار.

## پشته

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Zustand (سبد و علاقه‌مندی)
- next-themes (حالت شب)

## معماری لایه‌ای

```
src/
  app/          صفحات و روتینگ
  models/       مدل‌های دامنه
  services/     سرویس داده و Server Actions
  data/         دیتای mock (جایگزین‌پذیر با API)
  store/        state کلاینت
  components/   UI (ui / layout / product / home / cart / service)
  hooks/
  lib/
  providers/
```

لایهٔ سرویس تنها نقطهٔ دسترسی به داده است. صفحات مستقیم به `data` وصل نمی‌شوند.

## اجرا

```bash
npm install
npm run dev
```

آدرس پیش‌فرض: [http://localhost:3000](http://localhost:3000)
