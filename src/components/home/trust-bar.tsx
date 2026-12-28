import { Container } from "@/components/ui/container";
import { ShieldCheck, Truck, Wrench, BadgeCheck } from "lucide-react";

const items = [
  { icon: ShieldCheck, title: "گارانتی اصالت", text: "کالای اصلی با گارانتی رسمی برند" },
  { icon: Wrench, title: "نصب تخصصی", text: "اعزام نصاب ست‌شده با نوع محصول" },
  { icon: Truck, title: "ارسال مطمئن", text: "بسته‌بندی ایمن برای شیر و سرامیک" },
  { icon: BadgeCheck, title: "مشاوره انتخاب", text: "هماهنگی فینیش، ابعاد و فشار آب" },
];

export function TrustBar() {
  return (
    <section className="relative z-10 mt-2 px-4 pb-1 sm:px-6 lg:px-8">
      <Container className="soft-card grid gap-6 p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-start gap-3">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold/15 text-gold-deep dark:text-gold-soft">
              <Icon className="size-5" strokeWidth={1.75} />
            </span>
            <div>
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{text}</p>
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}